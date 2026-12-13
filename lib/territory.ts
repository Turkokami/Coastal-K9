/**
 * Cumulative service territory matrix — AUTHORITATIVE business rule (Kim, 13 Dec 2026, Revision 3-B.4).
 * Territories build on each other: South Carolina gets every nationwide service plus the SC services;
 * the local area gets everything plus general pest control. See GUARDRAILS.md "Service territories".
 * Never offer termite services anywhere.
 */
export type Tier = 'nationwide' | 'sc' | 'local';
export type Svc = { label: string; href: string };

export const NATIONWIDE: Svc[] = [
  { label: 'K9 bed bug detection', href: '/bed-bug-control/' },
  { label: 'K9 rodent detection', href: '/nationwide-k9-rodent-detection/' },
  { label: 'K9 rodent abatement', href: '/nationwide-k9-rodent-detection/' },
  { label: 'Rodent exclusion', href: '/rodent-control/' },
  { label: 'Rodent repairs', href: '/repairs/' },
];
export const SOUTH_CAROLINA: Svc[] = [
  { label: 'Bed bug treatment', href: '/bed-bug-treatment/' },
  { label: 'K9 goose management', href: '/goose-control/' },
];
export const LOCAL: Svc[] = [
  { label: 'General pest control', href: '/pest-control/' },
  { label: 'Ant control', href: '/fire-ant-control/' },
  { label: 'Cockroach control', href: '/cockroach-control/' },
  { label: 'Spider control', href: '/spider-control/' },
  { label: 'Mosquito control', href: '/mosquito-control/' },
];
export const LOCAL_AREA_TEXT = 'within about 50 miles of our Windsor base, including Aiken, North Augusta, Graniteville, Columbia and Lexington';

/** Town pages outside the local area (South Carolina tier). Every other SC town page on the site is inside the local area. */
export const SC_TIER_TOWNS = new Set(['/pest-control-charleston-sc/', '/pest-control-greenville-sc/']);

/** Single-tier service pages: the one-line "Where we offer this" note. */
export const SERVICE_TIER: Record<string, Tier> = {
  '/bed-bug-control/': 'nationwide', '/rodent-control/': 'nationwide', '/repairs/': 'nationwide', '/nationwide-k9-rodent-detection/': 'nationwide',
  '/bed-bug-treatment/': 'sc', '/goose-control/': 'sc', '/hoa-golf-course-goose-management/': 'sc',
  '/pest-control/': 'local', '/home-pest-plan/': 'local', '/cockroach-control/': 'local', '/spider-control/': 'local', '/mosquito-control/': 'local', '/fire-ant-control/': 'local',
};

/** Windsor, SC and a ~50-mile (80.5 km) radius, for structured data. */
export const LOCAL_GEO = { '@type': 'GeoCircle', geoMidpoint: { '@type': 'GeoCoordinates', latitude: 33.4785, longitude: -81.5109 }, geoRadius: 80467 };

export function offerCatalog() {
  const cat = (name: string, area: object, list: Svc[]) => ({
    '@type': 'OfferCatalog', name, areaServed: area,
    itemListElement: list.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.label } })),
  });
  return {
    '@type': 'OfferCatalog', name: 'Services by territory (cumulative: South Carolina includes all nationwide services; the local area includes all services)',
    itemListElement: [
      cat('Nationwide services', { '@type': 'Country', name: 'United States' }, NATIONWIDE),
      cat('South Carolina services (in addition to all nationwide services)', { '@type': 'State', name: 'South Carolina' }, SOUTH_CAROLINA),
      cat('Local services within about 50 miles of Windsor, SC (in addition to all nationwide and South Carolina services)', LOCAL_GEO, LOCAL),
    ],
  };
}
