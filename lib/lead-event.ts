// Send a lead event to GA4 (gtag) and to a GTM container if either is loaded. Safe to call when neither is.
export function leadEvent(name: string, params: Record<string, string>) {
  if (typeof window === 'undefined') return;
  const w = window as any;
  w.dataLayer?.push({ event: name, ...params });
  if (typeof w.gtag === 'function') w.gtag('event', name, params);
}
