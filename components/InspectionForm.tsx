'use client';
import { useState, useId, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { SITE } from '@/lib/site';
import { topicFor, smsHref, SOURCE_KEY, type LeadSource } from '@/lib/leads';

const PROPERTY = ['Residential Home', 'Apartment/Condo', 'Short-Term Rental', 'Farm, Barn or Coop', 'Hotel/Motel', 'Commercial Property', 'School', 'Healthcare Facility', 'Restaurant', 'Warehouse', 'Food Processing / Agriculture', 'Pest Control Company (Partner)', 'Other'];
const PROPERTY_COMMERCIAL = ['Commercial Property', 'Food Processing / Agriculture', 'Warehouse', 'Restaurant', 'Hotel/Motel', 'Healthcare Facility', 'School', 'Apartment Community / Property Management', 'Farm, Barn or Coop', 'Pest Control Company (Partner)', 'Other'];
// Every service with its own page is listed (independent deep dive, Dec 2026). The page's own service is preselected.
const SERVICE = ['Bed Bug Detection', 'Bed Bug Treatment', 'Masters Rental Bed Bug Inspection', 'Rodent Removal & Exclusion', 'Rodent Detection', 'Chicken Coop / Barn Rodents', 'Mouse Removal & Cleanup', 'Rodent Smoke Testing', 'Four Seasons Home Plan', 'General Pest Control', 'Fire Ant Control', 'Mole Control', 'Mosquito & Tick Control', 'Spider Control', 'Cockroach Control', 'Ant Control', 'Fly Control', 'Goose Management', 'Bird Exclusion', 'Nationwide Rodent Program', 'Pest Company Partnership', 'Multiple Services'];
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
  useEffect(() => { const t = topicFor(path); if (t && SERVICE.includes(t.service)) setService((s) => s || t.service); }, [path]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    setState('sending'); setErr('');
    try {
      const r = await fetch('/api/inquiry/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...data, page: window.location.pathname, source: readSource() }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) throw new Error(j.error || 'send failed');
      (window as any).dataLayer?.push({ event: 'generate_lead', form: 'inspection' });
      window.location.assign('/thank-you/');
    } catch (ex: any) {
      setState('error');
      // Backup: if the email can't be sent, the visitor can send the same request by text in one tap.
      setFallback(smsHref(`Inspection request from ${data.name || ''}, ${data.city || ''}. ${data.service || ''}. ${String(data.details || '').slice(0, 300)}`.replace(/\s+/g, ' ').trim()));
      setErr(ex?.message === 'invalid' ? 'Please fill in your name, phone, email and city.' : `Something went wrong sending your request. Please call ${SITE.phone} — we answer.`);
    }
  }

  return (
    <form className={`ifm${compact ? ' ifm-compact' : ''}`} onSubmit={onSubmit} id={anchor ? 'inspection' : undefined} aria-labelledby={hid} noValidate={false}>
      <h2 id={hid}>{heading}</h2>
      <p className="ifm-sub">Tell us what you’re dealing with and a Coastal K9 specialist will call you back — usually the same business day.</p>
      <div className="ifm-grid">
        <label><span className="lbl">Full name<i aria-hidden="true">*</i></span><input name="name" required autoComplete="name" /></label>
        <label><span className="lbl">Phone<i aria-hidden="true">*</i></span><input name="phone" type="tel" required autoComplete="tel" inputMode="tel" /></label>
        <label><span className="lbl">Email<i aria-hidden="true">*</i></span><input name="email" type="email" required autoComplete="email" /></label>
        <label><span className="lbl">City<i aria-hidden="true">*</i></span><input name="city" required autoComplete="address-level2" /></label>
        <label><span className="lbl">Property type<i aria-hidden="true">*</i></span>
          <select name="propertyType" required defaultValue="">
            <option value="" disabled>Choose…</option>
            {(commercial ? PROPERTY_COMMERCIAL : PROPERTY).map((o) => <option key={o}>{o}</option>)}
          </select>
        </label>
        <label><span className="lbl">Service needed<i aria-hidden="true">*</i></span>
          <select name="service" required value={service} onChange={(e) => setService(e.target.value)}>
            <option value="" disabled>Choose…</option>
            {SERVICE.map((o) => <option key={o}>{o}</option>)}
          </select>
        </label>
        {!compact && <label className="ifm-wide"><span className="lbl">Inspection address</span><input name="address" autoComplete="street-address" /></label>}
        <label className="ifm-wide"><span className="lbl">How did you hear about us? <small>(optional)</small></span>
          <select name="heard" defaultValue="">
            <option value="">Choose…</option>
            {HEARD.map((o) => <option key={o}>{o}</option>)}
          </select>
        </label>
        <label className="ifm-wide"><span className="lbl">What are you seeing?</span><textarea name="details" rows={compact ? 2 : 4} /></label>
        {/* honeypot — named so mobile autofill leaves it alone */}
        <div className="hp" aria-hidden="true"><label>Leave blank<input name="secondary_ref" tabIndex={-1} autoComplete="off" data-1p-ignore data-lpignore="true" /></label></div>
      </div>
      <button className="btn btn-primary btn-lg ifm-submit" type="submit" disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending…' : 'Request My Inspection'}
      </button>
      <p className="ifm-alt">Prefer to talk? Call <a href={SITE.phoneHref}>{SITE.phone}</a> or <a href={SITE.smsHref}>send us a text</a> · Mon–Fri 8–6, Sat 8–4</p>
      <p role="alert" aria-live="assertive" className="ifm-err">{state === 'error' ? err : ''}</p>
      {state === 'error' && fallback ? <p className="ifm-alt"><a className="btn btn-teal" href={fallback}>Text us this request instead</a></p> : null}
    </form>
  );
}
