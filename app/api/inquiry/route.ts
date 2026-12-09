import { NextResponse } from 'next/server';
import { SITE } from '@/lib/site';
import { channelOf, CLICK_IDS, UTMS, SERVICES, type LeadSource } from '@/lib/leads';

// Sends inspection requests via Resend. Env: RESEND_API_KEY, INQUIRY_TO (default Kim@ck9ps.com),
// INQUIRY_FROM (a verified Resend sender, e.g. "Coastal K9 Website <inquiries@ck9ps.com>").
const clean = (v: unknown, n = 500) => String(v ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, n);
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

// At most 5 inquiries per visitor address per hour. In memory, so per server instance: a speed bump.
const LIMIT = 5;
const WINDOW_MS = 60 * 60 * 1000;
const hits = new Map<string, { count: number; start: number }>();
function overLimit(req: Request): boolean {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || req.headers.get('x-real-ip') || 'unknown';
  const now = Date.now();
  const h = hits.get(ip);
  if (!h || now - h.start >= WINDOW_MS) hits.set(ip, { count: 1, start: now });
  else h.count += 1;
  if (hits.size > 5000) for (const [k, v] of hits) if (now - v.start >= WINDOW_MS) hits.delete(k);
  return (hits.get(ip)?.count ?? 0) > LIMIT;
}

export async function POST(req: Request) {
  let b: Record<string, unknown> = {};
  try { b = await req.json(); } catch { return NextResponse.json({ ok: false, error: 'invalid' }, { status: 400 }); }
  if (clean(b.secondary_ref)) return NextResponse.json({ ok: true }); // bot
  const f = {
    name: clean(b.name, 120), phone: clean(b.phone, 40), email: clean(b.email, 160), city: clean(b.city, 120),
    propertyType: clean(b.propertyType, 80), service: clean(b.service, 80), address: clean(b.address, 240),
    details: String(b.details ?? '').trim().slice(0, 4000), page: clean(b.page, 200), heard: clean(b.heard, 80),
    business: clean(b.business, 160), sites: clean(b.sites, 40),
  };
  const commercial = b.form === 'commercial';
  // Where the lead came from (independent deep dive, Dec 2026): recorded by the browser on the visitor's first page.
  const rawSrc = (b.source && typeof b.source === 'object' ? b.source : {}) as Record<string, unknown>;
  const src: LeadSource = {};
  for (const k of ['landing', 'referrer', 'firstSeen', ...CLICK_IDS, ...UTMS] as const) { const v = clean(rawSrc[k], 300); if (v) src[k] = v; }
  const source = {
    'found us via': channelOf(src),
    'they said': f.heard || '(not answered)',
    'first page they saw': src.landing || '(unknown)',
    'came from site': src.referrer || '(none)',
    'first visit': src.firstSeen || '(unknown)',
    'ad / campaign tags': [...UTMS, ...CLICK_IDS].filter((k) => src[k]).map((k) => `${k}=${src[k]}`).join(' · ') || '(none)',
  };
  // Email is optional on the home form (ChatGPT audit, Dec 2026); required, with the business name, on the commercial form.
  const emailOk = /^\S+@\S+\.\S+$/.test(f.email);
  if (f.email && !emailOk) return NextResponse.json({ ok: false, error: 'invalid' }, { status: 400 });
  if (!f.name || !f.phone || !f.city || (commercial && (!emailOk || !f.business))) return NextResponse.json({ ok: false, error: 'invalid' }, { status: 400 });
  const key = process.env.RESEND_API_KEY;
  if (!key) return NextResponse.json({ ok: false, error: 'not configured' }, { status: 503 });
  if (overLimit(req)) return NextResponse.json({ ok: false, error: 'Too many requests. Please try again later or call us.' }, { status: 429 });
  const row = ([k, v]: [string, string]) => `<tr><td style="padding:4px 10px;color:#555">${esc(k)}</td><td style="padding:4px 10px"><b>${esc(v).replace(/\n/g, '<br>')}</b></td></tr>`;
  const { heard: _heard, ...rest } = f;
  const shown = Object.fromEntries(Object.entries(rest).filter(([k, v]) => v || ['name', 'phone', 'email', 'city', 'service'].includes(k)));
  if (!shown.email) shown.email = '(not given: call or text them back)';
  const rows = Object.entries(shown).map(row).join('');
  const srcRows = Object.entries(source).map(row).join('');
  // Log only when and where a lead came from, never the customer's details (fix-first review, Dec 2026).
  // The email to Kim is the record of the lead itself.
  console.log('[lead]', JSON.stringify({ at: new Date().toISOString(), via: source['found us via'], page: f.page, service: SERVICES.includes(f.service) ? f.service : '' }));
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.INQUIRY_FROM || 'Coastal K9 Website <inquiries@ck9ps.com>',
      to: (process.env.INQUIRY_TO || 'Kim@ck9ps.com').split(',').map((s) => s.trim()),
      ...(emailOk ? { reply_to: f.email } : {}),
      subject: `${commercial ? 'Commercial request' : 'Inspection request'} — ${f.business ? f.business + ' — ' : ''}${f.service || 'service'} — ${f.city}`,
      html: `<h2>New inspection request</h2><table>${rows}</table><h3 style="margin-top:18px">Where this lead came from</h3><table>${srcRows}</table>`,
    }),
  });
  if (!r.ok) { console.error('[lead] email failed', r.status); return NextResponse.json({ ok: false, error: 'send failed' }, { status: 502 }); }
  // Confirmation to the customer. Best effort: a failure here never fails the request.
  // Bot check: a person takes more than a few seconds to fill the form. Scripts that post straight to this
  // address (no time sent) or fill it instantly still reach Kim, but get no confirmation email.
  const human = Number(b.t) >= 4000 && emailOk;
  if (process.env.INQUIRY_CONFIRM !== 'off' && human) {
    // Nothing the visitor typed is repeated in this email, so the form can't be used to send someone else
    // a message in our name. Only a service picked from our own list is named (fix-first review, Dec 2026).
    const svc = SERVICES.includes(f.service) ? f.service : '';
    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.INQUIRY_FROM || 'Coastal K9 Website <inquiries@ck9ps.com>',
        to: [f.email],
        reply_to: SITE.email,
        subject: 'We got your request | Coastal K9 and Pest Solutions',
        html: `<p>Hello,</p><p>Thanks for contacting Coastal K9 and Pest Solutions. We got your request${svc ? ` for <b>${esc(svc)}</b>` : ''} and will call you back, usually the same business day.</p><p>Need us sooner? Call or text <a href="${SITE.phoneHref}">${SITE.phone}</a>. Photos help a lot: text us a picture of what you're seeing, or reply to this email with one.</p><p>Hours: Mon–Fri 8–6, Sat 8–4.</p><p>Coastal K9 and Pest Solutions<br>${SITE.address.city}, ${SITE.address.region} · <a href="${SITE.url}">ck9ps.com</a></p>`,
      }),
    }).catch(() => null);
  }
  return NextResponse.json({ ok: true });
}
