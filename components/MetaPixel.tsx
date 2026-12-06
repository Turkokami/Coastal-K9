'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Meta (Facebook) Pixel for Facebook/Instagram ads (Kim, Dec 2026).
// The Pixel/dataset ID comes from Meta Events Manager and is set in Vercel as NEXT_PUBLIC_META_PIXEL_ID.
// With no ID set, nothing loads and nothing fires.
// - PageView: every page, including in-site page changes (Next.js does not reload the page between links).
// - Lead: only after a successful inspection form submission. InspectionForm sets a one-time flag once the
//   server accepts the request, then sends the visitor to /thank-you/; the Lead fires here on that page and the
//   flag is cleared, so reloading or visiting /thank-you/ directly never counts as a lead.
const PIXEL_ID = (process.env.NEXT_PUBLIC_META_PIXEL_ID || '').trim();
export const LEAD_FLAG = 'ck9-meta-lead';

type Fbq = ((...args: unknown[]) => void) & { callMethod?: (...a: unknown[]) => void; queue: unknown[]; push: Fbq; loaded: boolean; version: string };
declare global { interface Window { fbq?: Fbq; _fbq?: Fbq; __ck9PixelInit?: boolean } }

function loadPixel(id: string) {
  if (window.__ck9PixelInit) return;
  window.__ck9PixelInit = true;
  // Meta's standard base code, unminified
  if (!window.fbq) {
    const n = function (...args: unknown[]) {
      if (n.callMethod) n.callMethod(...args); else n.queue.push(args);
    } as Fbq;
    n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
    window.fbq = n; if (!window._fbq) window._fbq = n;
    const s = document.createElement('script');
    s.async = true; s.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(s);
  }
  window.fbq('init', id);
}

export default function MetaPixel() {
  const path = usePathname();
  useEffect(() => {
    if (!PIXEL_ID || !/^\d{6,20}$/.test(PIXEL_ID)) return;
    loadPixel(PIXEL_ID);
    window.fbq?.('track', 'PageView');
    if (path === '/thank-you/' || path === '/thank-you') {
      let lead = false;
      try { lead = sessionStorage.getItem(LEAD_FLAG) === '1'; sessionStorage.removeItem(LEAD_FLAG); } catch { /* storage blocked */ }
      if (lead) window.fbq?.('track', 'Lead', { content_name: 'Inspection request form' });
    }
  }, [path]);
  if (!PIXEL_ID || !/^\d{6,20}$/.test(PIXEL_ID)) return null;
  return (
    <noscript>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img height="1" width="1" style={{ display: 'none' }} alt="" src={`https://www.facebook.com/tr?id=${PIXEL_ID}&ev=PageView&noscript=1`} />
    </noscript>
  );
}
