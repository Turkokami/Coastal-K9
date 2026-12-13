/**
 * Sends one lead event (call/text/email tap, form lead) to the Kim-owned analytics that is configured.
 * Exactly one route per event, so GA4 never counts it twice (Rev 3-B.3):
 *  - NEXT_PUBLIC_GTM_ID set: push to dataLayer for Kim's GTM container to forward.
 *  - otherwise, GA4 set directly: gtag('event', ...).
 * Params never include the visitor's name, phone, email or message.
 */
const GTM = process.env.NEXT_PUBLIC_GTM_ID || '';
export function leadEvent(name: string, params: Record<string, string>) {
  if (typeof window === 'undefined') return;
  const w = window as any;
  if (GTM) { (w.dataLayer = w.dataLayer || []).push({ event: name, ...params }); return; }
  if (typeof w.gtag === 'function') w.gtag('event', name, params);
}
