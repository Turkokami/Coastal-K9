'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { SITE } from '@/lib/site';
import { track } from '@vercel/analytics';
import { leadEvent } from '@/lib/lead-event';
import { smsHref, smsBodyFor, SOURCE_KEY, CLICK_IDS, UTMS, type LeadSource } from '@/lib/leads';

// Where the visitor came from, saved on their first page so the lead email can say it (independent deep dive, Dec 2026).
// First visit wins; a later visit from an ad or campaign link replaces it. Kept 90 days in this browser only.
function captureSource() {
  try {
    const q = new URLSearchParams(window.location.search);
    const tagged = [...CLICK_IDS, ...UTMS].some((k) => q.get(k));
    const old: LeadSource = JSON.parse(localStorage.getItem(SOURCE_KEY) || '{}');
    const fresh = old.firstSeen && Date.now() - Date.parse(old.firstSeen) < 90 * 864e5;
    if (fresh && !tagged) return;
    let referrer = document.referrer;
    try { if (referrer && new URL(referrer).host === window.location.host) referrer = ''; } catch { referrer = ''; }
    const src: LeadSource = { landing: (window.location.pathname + window.location.search).slice(0, 300), referrer: referrer.slice(0, 300), firstSeen: new Date().toISOString() };
    for (const k of [...CLICK_IDS, ...UTMS]) { const v = q.get(k); if (v) src[k] = v.slice(0, 200); }
    localStorage.setItem(SOURCE_KEY, JSON.stringify(src));
  } catch { /* storage blocked: the lead still sends, just without a source */ }
}
// Progressive enhancement only: the site works without JS.
export default function ClientEnhance() {
  const path = usePathname();
  useEffect(() => { captureSource(); }, []);
  useEffect(() => {
    // Text links open with a message already written for this page (deep dive, Dec 2026). Links that carry their own message are left alone.
    const fillSms = (a: HTMLAnchorElement) => { const h = a.getAttribute('href') || ''; if (h.startsWith('sms:') && (!h.includes('body=') || a.dataset.ck9sms)) { a.setAttribute('href', smsHref(smsBodyFor(window.location.pathname))); a.dataset.ck9sms = '1'; } };
    document.querySelectorAll<HTMLAnchorElement>('a[href^="sms:"]').forEach(fillSms);
    // close open menus on navigation
    document.querySelectorAll('details.dd[open]').forEach((d) => d.removeAttribute('open'));
    const nc = document.getElementById('navcheck') as HTMLInputElement | null; if (nc) nc.checked = false;
    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      // Lead tracking (ChatGPT audit, Dec 2026): count call and text taps in Google Tag Manager next to form leads.
      // Listings/calls audit (Dec 2026): email taps are counted too, and every tap also goes to Vercel Analytics as a custom event.
      const contact = t.closest('a[href^="tel:"], a[href^="sms:"], a[href^="mailto:"]') as HTMLAnchorElement | null;
      if (contact) {
        const href = contact.getAttribute('href')!;
        const method = href.startsWith('sms:') ? 'text' : href.startsWith('mailto:') ? 'email' : 'call';
        if (method === 'text') fillSms(contact);
        // Only Coastal K9's own number and address count as leads (the About page also links a rescue's phone and email).
        // Rev 3-B.3 fix: compare only the number before '?', because text links carry a prefilled message whose digits broke the match (text taps were never counted).
        const ours = method === 'email' ? href.toLowerCase().includes(SITE.email.toLowerCase()) : href.split('?')[0].replace(/\D/g, '').endsWith(SITE.phone.replace(/\D/g, ''));
        if (ours) {
          const where = contact.closest('.mobilebar') ? 'mobile_bar' : contact.closest('.site-header') ? 'header' : contact.closest('.ifm') ? 'form' : contact.closest('.site-footer') ? 'footer' : 'page';
          leadEvent(method === 'text' ? 'text_click' : method === 'email' ? 'email_click' : 'phone_click', { contact_method: method, link_location: where, page_path: window.location.pathname });
          track(method === 'text' ? 'Text tap' : method === 'email' ? 'Email tap' : 'Call tap', { where, page: window.location.pathname });
        }
      }
      // YouTube facade
      const yt = t.closest('.k-yt') as HTMLElement | null;
      if (yt && !yt.querySelector('iframe')) {
        const id = yt.dataset.yt;
        yt.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1" title="${yt.dataset.title || 'Coastal K9 and Pest Solutions video'}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
        return;
      }
      // one dropdown open at a time; close when clicking outside
      document.querySelectorAll('details.dd[open]').forEach((d) => { if (!d.contains(t)) d.removeAttribute('open'); });
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { document.querySelectorAll('details.dd[open]').forEach((d) => d.removeAttribute('open')); const nc = document.getElementById('navcheck') as HTMLInputElement | null; if (nc) nc.checked = false; }
    };
    // small menu-bar logo fades in only once the big logo band has scrolled away
    const mast = document.querySelector('.masthead');
    const hdr = document.querySelector('.site-header');
    let io: IntersectionObserver | null = null;
    if (mast && hdr && 'IntersectionObserver' in window) {
      io = new IntersectionObserver(([en]) => hdr.classList.toggle('mast-on', en.isIntersecting), { threshold: 0 });
      io.observe(mast);
    }
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    return () => { io?.disconnect(); document.removeEventListener('click', onClick); document.removeEventListener('keydown', onKey); };
  }, [path]);
  return null;
}
