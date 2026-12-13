import { SITE } from './site';
/**
 * Cumulative service territory matrix — AUTHORITATIVE business rule (Kim, 13 Dec 2026, Revision 3-B.4; final 3-B.5: ALL rodent services
 * (K9, conventional rat and mouse, farm/agricultural, exclusion and repairs, plumbing smoke testing) are nationwide).
 * Final owner decisions (20:49 UTC): falconry bird abatement (partner) nationwide; bird exclusion + mole control SC-wide;
 * fly control local; armadillo removal + exclusion SC-wide (20:56 UTC). Bite & pest monitoring and other wildlife work are NOT offered.
 * Territories build on each other: South Carolina gets every nationwide service plus the SC services;
 * the local area gets everything plus general pest control. See GUARDRAILS.md "Service territories".
 * Never offer termite services anywhere.
 */
export type Tier = 'nationwide' | 'sc' | 'local';
export type Svc = { label: string; href: string };

export const NATIONWIDE: Svc[] = [
  { label: 'K9 bed bug inspections', href: '/bed-bug-control/' },
  { label: 'K9 rodent detection', href: '/nationwide-k9-rodent-detection/' },
  { label: 'K9 rodent abatement', href: '/nationwide-k9-rodent-detection/' },
  { label: 'Rodent control', href: '/rodent-control/' },
  { label: 'Rat and mouse control', href: '/rat-mouse-control/' },
  { label: 'Farm and agricultural rodent control', href: '/farm-rodent-control/' },
  { label: 'Rodent exclusion and repairs', href: '/repairs/' },
  { label: 'Plumbing smoke testing', href: '/rodent-smoke-testing/' },
  { label: 'Falconry bird abatement (partner)', href: '/falconry-bird-abatement/' },
];
export const SOUTH_CAROLINA: Svc[] = [
  { label: 'Bed bug treatment', href: '/bed-bug-treatment/' },
  { label: 'K9 goose management', href: '/goose-control/' },
  { label: 'Bird exclusion', href: '/bird-exclusion/' },
  { label: 'Mole control', href: '/mole-control/' },
  { label: 'Armadillo removal and exclusion', href: '/wildlife-removal/' },
];
export const LOCAL: Svc[] = [
  { label: 'General pest control', href: '/pest-control/' },
  { label: 'Ant control', href: '/pest-control/' }, // general ant work (incl. fire and carpenter ants) is on /pest-control/; /fire-ant-control/ is lawn fire ants only
  { label: 'Cockroach control', href: '/cockroach-control/' },
  { label: 'Spider control', href: '/spider-control/' },
  { label: 'Mosquito control', href: '/mosquito-control/' },
  { label: 'Fly control', href: '/fly-control/' },
];
export const LOCAL_AREA_TEXT = 'within about 50 miles of our Windsor base, including Aiken, North Augusta, Graniteville, Columbia and Lexington';

/** Town pages outside the local area (South Carolina tier). Every other SC town page on the site is inside the local area. */
export const SC_TIER_TOWNS = new Set(['/pest-control-charleston-sc/', '/pest-control-greenville-sc/']);

/** Single-tier service pages: the one-line "Where we offer this" note. */
export const SERVICE_TIER: Record<string, Tier> = {
  '/bed-bug-control/': 'nationwide', '/rodent-control/': 'nationwide', '/repairs/': 'nationwide', '/nationwide-k9-rodent-detection/': 'nationwide',
  '/rat-mouse-control/': 'nationwide', '/farm-rodent-control/': 'nationwide', '/rodent-smoke-testing/': 'nationwide', '/tournament-week-rental-bed-bug-inspection/': 'nationwide',
  '/falconry-bird-abatement/': 'nationwide', '/offshore-oil-rig-bed-bug-inspections/': 'nationwide', '/bird-exclusion/': 'sc', '/mole-control/': 'sc', '/wildlife-removal/': 'sc', '/fly-control/': 'local',
  '/bed-bug-treatment/': 'sc', '/goose-control/': 'sc', '/hoa-golf-course-goose-management/': 'sc',
  '/pest-control/': 'local', '/home-pest-plan/': 'local', '/cockroach-control/': 'local', '/spider-control/': 'local', '/mosquito-control/': 'local', '/fire-ant-control/': 'local',
};

/** Statewide (SC tier) pages name these places; the services are available anywhere in South Carolina, not only here (Rev 3-B.5). */
export const SC_PLACES = 'Charleston, Greenville, Myrtle Beach, Hilton Head Island, Columbia, Lexington, Aiken, North Augusta, Graniteville, Wagener and Williston';

/**
 * Local area for structured data: the towns we serve within about 50 miles of Windsor, as named places.
 * Rev 3-B.5 privacy check: no coordinates or map point are published (a centre point could be mistaken for a private address).
 */
export const LOCAL_TOWNS = SITE.areaServed.filter((c) => c !== 'Charleston' && c !== 'Greenville');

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
      cat('Local services within about 50 miles of Windsor, SC (in addition to all nationwide and South Carolina services)', LOCAL_TOWNS.map((c) => ({ '@type': 'City', name: `${c}, SC` })), LOCAL),
    ],
  };
}
