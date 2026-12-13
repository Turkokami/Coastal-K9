'use client';
import { useState, useId, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { SITE } from '@/lib/site';
import { topicFor, smsHref, SOURCE_KEY, SERVICES as SERVICE, type LeadSource } from '@/lib/leads';
import { track } from '@vercel/analytics';
import { leadEvent } from '@/lib/lead-event';

const PROPERTY_COMMERCIAL = ['Commercial Property', 'Food Processing / Agriculture', 'Warehouse', 'Restaurant', 'Hotel/Motel', 'Healthcare Facility', 'School', 'Apartment Community / Property Management', 'Farm, Barn or Coop', 'Pest Control Company (Partner)', 'Other'];
const HEARD = ['Google search', 'Google Maps', 'Facebook', 'Instagram', 'Friend, family or neighbor', 'Nextdoor', 'Saw your truck or a sign', 'Another pest company referred me', 'ChatGPT or another AI assistant', 'BBB', 'Returning customer', 'Other'];

function readSource(): LeadSource {
  try { return JSON.parse(localStorage.getItem(SOURCE_KEY) || '{}'); } catch { return {}; }
}

export default function InspectionForm({ compact = false, heading = 'Request an Inspection', anchor = false, commercial = false }: { compact?: boolean; heading?: string; anchor?: boolean; commercial?: boolean }) {
  const hid = useId();
  const path = usePathname() || '/';
  const [state, setState] = useState<'idle' | 'sending' | 'error'>('idle');
  const [err, setErr] = useState('');
  const [fallback, setFallback] = useState('');
  const [service, setService] = useState('');
  const [shownAt] = useState(() => Date.now());
  useEffect(() => { const t = topicFor(path); if (t && SERVICE.includes(t.service)) setService((s) => s || t.service); }, [path]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    setState('sending'); setErr('');
    try {
      const r = await fetch('/api/inquiry/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...data, form: commercial ? 'commercial' : 'home', page: window.location.pathname, source: readSource(), t: Date.now() - shownAt }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) throw new Error(j.error || 'send failed');
      leadEvent('generate_lead', { form: commercial ? 'commercial' : 'inspection' });
      track('Form lead', { page: window.location.pathname });
      window.location.assign('/thank-you/');
    } catch (ex: any) {
      setState('error');
      // Backup: if the email can't be sent, the visitor can send the same request by text in one tap.
      setFallback(smsHref(`Inspection request from ${data.name || ''}, ${data.city || ''}. ${data.service || ''}. ${String(data.details || '').slice(0, 300)}`.replace(/\s+/g, ' ').trim()));
      setErr(ex?.message === 'invalid' ? (commercial ? 'Please fill in your name, business, phone, email and city.' : 'Please fill in your name, phone and city.') : `Something went wrong sending your request. Please call ${SITE.phone} — we answer.`);
    }
  }

  return (
    <form className={`ifm${compact ? ' ifm-compact' : ''}`} onSubmit={onSubmit} id={anchor ? 'inspection' : undefined} aria-labelledby={hid} noValidate={false}>
      <h2 id={hid}>{heading}</h2>
      <p className="ifm-sub">Tell us what you’re dealing with and a Coastal K9 and Pest Solutions specialist will call you back — usually the same business day.</p>
      <div className="ifm-grid">
        {/* ChatGPT audit (Dec 2026): the home form asks only what we need to call back (name, phone, city, service).
            Email, property type and the address are optional or asked on the call. The commercial form keeps them and adds the business name. */}
        <label><span className="lbl">Full name<i aria-hidden="true">*</i></span><input name="name" required autoComplete="name" /></label>
        {commercial && <label><span className="lbl">Business name<i aria-hidden="true">*</i></span><input name="business" required autoComplete="organization" /></label>}
        <label><span className="lbl">Phone<i aria-hidden="true">*</i></span><input name="phone" type="tel" required autoComplete="tel" inputMode="tel" /></label>
        {commercial
          ? <label><span className="lbl">Email<i aria-hidden="true">*</i></span><input name="email" type="email" required autoComplete="email" /></label>
          : <label><span className="lbl">Email <small>(optional)</small></span><input name="email" type="email" autoComplete="email" /></label>}
        <label><span className="lbl">City<i aria-hidden="true">*</i></span><input name="city" required autoComplete="address-level2" /></label>
        {commercial && <label><span className="lbl">Property type<i aria-hidden="true">*</i></span>
          <select name="propertyType" required defaultValue="">
            <option value="" disabled>Choose…</option>
            {PROPERTY_COMMERCIAL.map((o) => <option key={o}>{o}</option>)}
          </select>
        </label>}
        <label><span className="lbl">Service needed<i aria-hidden="true">*</i></span>
          <select name="service" required value={service} onChange={(e) => setService(e.target.value)}>
            <option value="" disabled>Choose…</option>
            {SERVICE.map((o) => <option key={o}>{o}</option>)}
          </select>
        </label>
        {commercial && <label><span className="lbl">Number of sites or buildings <small>(optional)</small></span><input name="sites" inputMode="numeric" /></label>}
        <label className="ifm-wide"><span className="lbl">What are you seeing? <small>(optional)</small></span><textarea name="details" rows={compact ? 2 : 3} /></label>
        <label className="ifm-wide"><span className="lbl">How did you hear about us? <small>(optional)</small></span>
          <select name="heard" defaultValue="">
            <option value="">Choose…</option>
            {HEARD.map((o) => <option key={o}>{o}</option>)}
          </select>
        </label>
        {/* honeypot — named so mobile autofill leaves it alone */}
        <div className="hp" aria-hidden="true"><label>Leave blank<input name="secondary_ref" tabIndex={-1} autoComplete="off" data-1p-ignore data-lpignore="true" /></label></div>
      </div>
      <button className="btn btn-primary btn-lg ifm-submit" type="submit" disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending…' : commercial ? 'Request My Assessment' : 'Request My Inspection'}
      </button>
      <p className="ifm-alt ifm-rating"><a href={SITE.readReviewsUrl} target="_blank" rel="noopener">Rated {SITE.rating.value}★ on Google · Read our reviews</a></p>
      <p className="ifm-alt">Prefer to talk? Call <a href={SITE.phoneHref}>{SITE.phone}</a> or <a href={SITE.smsHref}>send us a text</a> · {SITE.hoursShort}</p>
      <p role="alert" aria-live="assertive" className="ifm-err">{state === 'error' ? err : ''}</p>
      {state === 'error' && fallback ? <p className="ifm-alt"><a className="btn btn-teal" href={fallback}>Text us this request instead</a></p> : null}
    </form>
  );
}
