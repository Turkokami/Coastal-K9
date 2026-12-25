import fs from 'node:fs';
const legacyMedia = JSON.parse(fs.readFileSync(new URL('./content/legacy-media-redirects.json', import.meta.url)));

/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,           // matches every legacy WordPress URL exactly
  poweredByHeader: false,
  experimental: { inlineCss: true }, // no render-blocking stylesheet request (Keystone performance gate)
  images: { unoptimized: true }, // images are pre-optimised to responsive WebP in /public/media
  async redirects() {
    return [
      // Old Yoast / WordPress sitemap addresses Search Console may still hold
      { source: '/:type(page|post|category|post_tag|author|attachment|service|service-area|coupon)-sitemap:n(\\d*).xml', destination: '/sitemap.xml', permanent: true },
      { source: '/wp-sitemap-:rest(.+).xml', destination: '/sitemap.xml', permanent: true },
      { source: '/pest-library/eastern-subterranean-termite/', destination: '/pest-library/', permanent: true },
      // Wildlife: inspection & exclusion by Coastal K9 and Pest Solutions, trapping through a qualified partner
      // (Assignment 002, Kim 11 Dec 2026). /wildlife-removal/ is a live page again (falconry removed 20 Dec 2026, see below).
      // Old species addresses: armadillo goes to the armadillo page (/wildlife-removal/); the rest are retired (see below).
      // Kim, final 3-B.5 (13 Dec 2026): general wildlife removal/exclusion and bite & pest monitoring are no longer offered.
      // /bite-and-pest-monitoring/ redirects (GSC: 0 queries). /wildlife-removal/ is now the armadillo page (Kim, 20:56 UTC).
      // Kim, 20 Dec 2026 (Assignment 004-E): falconry is no longer offered, even through a partner
      { source: '/falconry-bird-abatement/', destination: '/bird-exclusion/', permanent: true },
      { source: '/bite-and-pest-monitoring/', destination: '/bed-bug-control/', permanent: true },
      { source: '/armadillo-removal/', destination: '/wildlife-removal/', permanent: true },
      // Kim, final 3-B.5 (13 Dec 2026, sec. 4): no relevant replacement exists for opossum, raccoon, squirrel, snake, beaver,
      // coyote or skunk removal (not offered), so those legacy WordPress URLs are retired: no redirect, they return 404.
      { source: '/pest-library/nine-banded-armadillo/', destination: '/wildlife-removal/', permanent: true },
      // Assignment 004-A (Kim, 17 Dec 2026): bat removal and exclusion is back (Aiken and Lexington counties), so the old bat library entry goes to it
      { source: '/pest-library/bat/', destination: '/bat-removal/', permanent: true },
      { source: '/pest-library/:slug(raccoon|eastern-gray-squirrel|virginia-opossum)/', destination: '/pest-library/', permanent: true },
      // Georgia service taken off the site (Kim, 4 Dec 2026)
      { source: '/pest-control-:town(augusta|evans|grovetown|harlem|hephzibah|martinez|thomson|waynesboro)-ga/', destination: '/service-areas/', permanent: true },
      // Masters page renamed to tournament week (fix-first review, Dec 2026: keep Augusta National's mark out of names)
      { source: '/masters-rental-bed-bug-inspection/', destination: '/tournament-week-rental-bed-bug-inspection/', permanent: true },
      // Gregg Park folded into Graniteville (Kim, 11 Dec 2026)
      { source: '/pest-control-gregg-park-aiken-sc/', destination: '/pest-control-graniteville-sc/', permanent: true },
      // Assignment 004-F: old addresses ChatGPT's audit found returning 404 (never pages in this build). Same rules as above: Gregg Park -> Graniteville; termite -> library index (no termite services).
      // 004-H: old opossum page still shows in Google but returned 404. Not a service we offer, so it goes to the services list.
      { source: '/opossum-removal/', destination: '/services/', permanent: true },
      { source: '/gregg-park-aiken-sc/', destination: '/pest-control-graniteville-sc/', permanent: true },
      { source: '/pest-library/:slug(termite|termites)/', destination: '/pest-library/', permanent: true },
      { source: '/nationwide-rodent-mitigation/', destination: '/nationwide-k9-rodent-detection/', permanent: true },
      { source: '/bed-bugs-hotels-multifamily-playbook/', destination: '/hotels-hospitality-pest-control/', permanent: true },
      { source: '/profile/kim-camera/', destination: '/about/', permanent: true },
      { source: '/pest-control-columbia-pest-control-sc/', destination: '/columbia-sc-pest-control/', permanent: true },
      { source: '/home/', destination: '/', permanent: true },
      // Old ucpaws.com (Wix) blog addresses, for when ucpaws.com points at this site (listings audit, Dec 2026)
      { source: '/post/keeping-geese-away-a-smart-safe-approach-for-communities-businesses/', destination: '/goose-control/', permanent: true },
      { source: '/post/:slug*', destination: '/coastal-k9-blog/', permanent: true },
      { source: '/mold-detection-dogs/', destination: '/services/', permanent: true },
      // pages removed Nov 2026 (no K9 accuracy or visual-inspection comparisons)
      { source: '/canine-scent-detection-accuracy/', destination: '/bed-bug-control/', permanent: true },
      { source: '/k9-vs-visual-bed-bug-inspection/', destination: '/bed-bug-control/', permanent: true },
      { source: '/k9-bed-bug-detection-guide/', destination: '/bed-bug-control/', permanent: true },
      // WordPress archive URLs that may be indexed or linked
      { source: '/category/:slug*', destination: '/coastal-k9-blog/', permanent: true },
      { source: '/tag/:slug*', destination: '/coastal-k9-blog/', permanent: true },
      { source: '/author/:slug*', destination: '/about/', permanent: true },
      { source: '/blog/', destination: '/coastal-k9-blog/', permanent: true },
      { source: '/coastal-k9-blog/page/:n', destination: '/coastal-k9-blog/', permanent: true },
      // Old WordPress service addresses go to the matching page (independent audit, 16 Dec 2026); anything else falls through to /services/
      { source: '/service/:slug(hoa-golf-course-goose-management|warehouse-distribution-pest-control|hotels-hospitality-pest-control|restaurant-food-service-pest-control|multifamily-property-management-pest-control|food-processing-manufacturing-pest-control|schools-student-housing-pest-control|repairs|bird-exclusion|healthcare-senior-living-pest-control|rodent-control|bed-bug-control|goose-control|commercial-pest-control)/', destination: '/:slug/', permanent: true },
      { source: '/service/:slug*', destination: '/services/', permanent: true },
      { source: '/service-area/:slug*', destination: '/service-areas/', permanent: true },
      { source: '/coupon/:slug*', destination: '/pest-control-coupons/', permanent: true },
      { source: '/comments/feed/', destination: '/coastal-k9-blog/', permanent: true },
      { source: '/feed/', destination: '/coastal-k9-blog/', permanent: true },
      { source: '/sitemap_index.xml', destination: '/sitemap.xml', permanent: true },
      { source: '/wp-sitemap.xml', destination: '/sitemap.xml', permanent: true },
      { source: '/sitemap-posttype-:t.xml', destination: '/sitemap.xml', permanent: true },
      // legacy image URLs (Google Images, backlinks) -> optimised copies
      ...Object.entries(legacyMedia).filter(([s]) => /^[A-Za-z0-9/_.-]+$/.test(s)).map(([source, destination]) => ({ source, destination, permanent: true })),
    ];
  },
  async headers() {
    return [
      { source: '/media/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
      { source: '/:path*', headers: [{ key: 'X-Content-Type-Options', value: 'nosniff' }, { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' }, { key: 'X-Frame-Options', value: 'SAMEORIGIN' }, { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' }, { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' }] },
    ];
  },
};
export default nextConfig;
