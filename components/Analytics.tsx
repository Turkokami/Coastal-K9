import Script from 'next/script';
// Tracking accounts must belong to Coastal K9 (Kim). The old WordPress vendor's Google Tag Manager
// container (GTM-NMPGCW4) is no longer loaded: Kim does not own it, and it carried that vendor's
// CallRail script (Kim never had a CallRail account), a dead Universal Analytics tag and a GA4
// property she cannot open (Rev 3-B.1, 13 Dec 2026).
//
// Turn tracking on with Kim's own IDs, set as Vercel environment variables (Production):
//   NEXT_PUBLIC_GA4_ID = G-XXXXXXXXXX  (Kim's own GA4 property; loads gtag.js directly, no GTM needed)
//   NEXT_PUBLIC_GTM_ID = GTM-XXXXXXX   (optional: only a container Kim owns)
// Use one of the two for GA4, not both, or page views are counted twice.
// With neither set, no Google script loads; Vercel Web Analytics (layout.tsx) keeps counting
// visits and Call/Text/Email/Form taps.
// Kim's own GA4 property (created 13 Dec 2026). A Measurement ID is public by design (it is visible in
// every page's HTML), so it is safe in code. NEXT_PUBLIC_GA4_ID in Vercel can still override it.
const GA4 = process.env.NEXT_PUBLIC_GA4_ID || 'G-7YSBX8B2BS';
const GTM = process.env.NEXT_PUBLIC_GTM_ID || '';

export default function Analytics() {
  if (!GA4 && !GTM) return null;
  return (
    <>
      {GA4 ? (
        <>
          <Script id="ga4-src" src={`https://www.googletagmanager.com/gtag/js?id=${GA4}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA4}',{allow_google_signals:false,allow_ad_personalization_signals:false});`}</Script>
        </>
      ) : null}
      {GTM ? (
        <Script id="gtm" strategy="afterInteractive">{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM}');`}</Script>
      ) : null}
    </>
  );
}

