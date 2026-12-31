import { SITE } from './site';
/**
 * Cumulative service territory matrix — AUTHORITATIVE business rule (Kim, 13 Dec 2026, Revision 3-B.4; final 3-B.5: ALL rodent services
 * (K9, conventional rat and mouse, farm/agricultural, exclusion and repairs, plumbing smoke testing) are nationwide).
 * Final owner decisions (20:49 UTC): falconry bird abatement (partner) nationwide; bird exclusion + mole control SC-wide;
 * fly control local; armadillo removal + exclusion SC-wide (20:56 UTC). Bite & pest monitoring and other wildlife work are NOT offered.
 * Assignment 004-A (Kim, 17 Dec 2026): bat removal and exclusion by our own team, Aiken County and Lexington County, SC ONLY
 * (never statewide, nationwide or Georgia). No other wildlife is reinstated.
 * Assignment 004-D (Kim, 20 Dec 2026): armadillo removal and exclusion is also Aiken County and Lexington County ONLY
 * (supersedes the 13 Dec SC-wide decision). Both live in COUNTY_SERVICES.
 * Kim, 20 Dec 2026: falconry removed entirely (page redirects to /bird-exclusion/).
 * Kim, 20 Dec 2026: mole control is Aiken County and Lexington County only (replaces SC-wide). Also in COUNTY_SERVICES.
 * Territories build on each other: South Carolina gets every nationwide service plus the SC services;
 * the local area gets everything plus general pest control. See GUARDRAILS.md "Service territories".
 * Never offer termite services anywhere.
 */
export type Tier = 'nationwide' | 'sc' | 'local' | 'counties';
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
];
export const SOUTH_CAROLINA: Svc[] = [
  { label: 'Bed bug treatment', href: '/bed-bug-treatment/' },
  { label: 'Bird exclusion', href: '/bird-exclusion/' },
];
export const LOCAL: Svc[] = [
  { label: 'General pest control', href: '/pest-control/' },
  { label: 'Ant control', href: '/pest-control/' }, // general ant work (incl. fire and carpenter ants) is on /pest-control/; /fire-ant-control/ is lawn fire ants only
  { label: 'Cockroach control', href: '/cockroach-control/' },
  { label: 'Spider control', href: '/spider-control/' },
  { label: 'Mosquito control', href: '/mosquito-control/' },
  { label: 'Fly control', href: '/fly-control/' },
];
/** Assignment 004-A: services limited to named counties (not a tier of the cumulative matrix; narrower than the local area). */
export const COUNTY_SERVICES: Svc[] = [
  { label: 'Bat removal and exclusion', href: '/bat-removal/' },
  { label: 'Armadillo removal and exclusion', href: '/wildlife-removal/' },
];
/** Assignments 004-G and 004-H (Kim, 21 and 24 Dec 2026): Aiken County, Lexington County and ALL of North Augusta, SC, including the Edgefield County part. */
export const MOLE_SERVICES: Svc[] = [{ label: 'Mole control', href: '/mole-control/' }];
export const MOLE_AREA_TEXT = 'Aiken County, Lexington County and North Augusta, South Carolina only';
/** Kim, 30 Dec 2026: goose management is Aiken, Lexington and Richland counties plus ALL of North Augusta, SC (replaces SC-wide). */
export const GOOSE_SERVICES: Svc[] = [{ label: 'K9 goose management', href: '/goose-control/' }];
export const GOOSE_COUNTIES = ['Aiken', 'Lexington', 'Richland'] as const;
export const GOOSE_AREA_TEXT = 'Aiken County, Lexington County, Richland County and North Augusta, South Carolina only';
export const BAT_COUNTIES = ['Aiken', 'Lexington'] as const;
export const COUNTY_AREA_TEXT = 'Aiken County and Lexington County, South Carolina only';

/** County for each town page (schema containedInPlace, and the county-limited bat service). */
export const COUNTY: Record<string, string> = {
  Aiken: 'Aiken', 'Beech Island': 'Aiken', Graniteville: 'Aiken', Jackson: 'Aiken', 'New Ellenton': 'Aiken', 'North Augusta': 'Aiken',
  Salley: 'Aiken', Wagener: 'Aiken', Warrenville: 'Aiken', Windsor: 'Aiken', Barnwell: 'Barnwell', Blackville: 'Barnwell', Williston: 'Barnwell',
  Edgefield: 'Edgefield', Johnston: 'Edgefield', Trenton: 'Edgefield', Lexington: 'Lexington', Cayce: 'Lexington', 'West Columbia': 'Lexington',
  Gilbert: 'Lexington', Irmo: 'Lexington', 'Batesburg-Leesville': 'Lexington', Columbia: 'Richland', Orangeburg: 'Orangeburg',
  Charleston: 'Charleston', Greenville: 'Greenville',
};
/** Assignment 004-E: towns that cross a county line. County-limited services cover only the part named here; we confirm the property's county at booking (city or ZIP is not enough). */
export const SPLIT_COUNTY: Record<string, string> = {
  'North Augusta': 'the Aiken County part of North Augusta (part of the city is in Edgefield County)',
  Irmo: 'the Lexington County part of Irmo (part of the town is in Richland County)',
  Cayce: 'the Lexington County part of Cayce (part of the city is in Richland County)',
  'Batesburg-Leesville': 'the Lexington County part of Batesburg-Leesville (part of the town is in Saluda County)',
};
export const splitCountyNote = (place: string | undefined): string | undefined => {
  if (!place) return undefined;
  const key = place.replace(/,\s*(SC|South Carolina)$/i, '').replace(/-/g, ' ').toLowerCase();
  const hit = Object.keys(SPLIT_COUNTY).find((t) => t.replace(/-/g, ' ').toLowerCase() === key);
  return hit ? SPLIT_COUNTY[hit] : undefined;
};
/** True when a town page is in Aiken County or Lexington County (bat and armadillo removal are offered there only). */
export const inBatCounty = (town: string | undefined) => !!town && (BAT_COUNTIES as readonly string[]).includes(COUNTY[town] ?? '');

/** True when a town page is in the goose management area (Kim, 30 Dec 2026). */
export const inGooseArea = (town: string | undefined) => !!town && (GOOSE_COUNTIES as readonly string[]).includes(COUNTY[town] ?? '');

export const LOCAL_AREA_TEXT = 'within about 50 miles of our Windsor base, including Aiken, North Augusta, Graniteville, Columbia and Lexington';

/** Town pages outside the local area (South Carolina tier). Every other SC town page on the site is inside the local area. */
export const SC_TIER_TOWNS = new Set(['/pest-control-charleston-sc/', '/pest-control-greenville-sc/']);

/** Single-tier service pages: the one-line "Where we offer this" note. */
export const SERVICE_TIER: Record<string, Tier> = {
  '/bed-bug-control/': 'nationwide', '/rodent-control/': 'nationwide', '/repairs/': 'nationwide', '/nationwide-k9-rodent-detection/': 'nationwide',
  '/rat-mouse-control/': 'nationwide', '/farm-rodent-control/': 'nationwide', '/rodent-smoke-testing/': 'nationwide', '/tournament-week-rental-bed-bug-inspection/': 'nationwide',
  '/offshore-oil-rig-bed-bug-inspections/': 'nationwide', '/bird-exclusion/': 'sc', '/mole-control/': 'counties', '/wildlife-removal/': 'counties', '/fly-control/': 'local',
  '/bat-removal/': 'counties',
  '/bed-bug-treatment/': 'sc', '/goose-control/': 'counties', '/hoa-golf-course-goose-management/': 'counties',
  '/pest-control/': 'local', '/home-pest-plan/': 'local', '/cockroach-control/': 'local', '/spider-control/': 'local', '/mosquito-control/': 'local', '/fire-ant-control/': 'local',
};

/** Statewide (SC tier) pages name these places; the services are available anywhere in South Carolina, not only here (Rev 3-B.5). */
export const SC_PLACES = 'Charleston, Greenville, Myrtle Beach, Hilton Head Island, Columbia, Lexington, Aiken, North Augusta, Graniteville, Wagener and Williston';

/**
 * Local area for structured data: the towns we serve within about 50 miles of Windsor, as named places.
 * Rev 3-B.5 privacy check: no coordinates or map point are published (a centre point could be mistaken for a private address).
 */
export const LOCAL_TOWNS = SITE.areaServed.filter((c) => c !== 'Charleston' && c !== 'Greenville');

/** Aiken County and Lexington County as schema.org places (Assignment 004-A). */
export const countyAreas = () => BAT_COUNTIES.map((c) => ({ '@type': 'AdministrativeArea', name: `${c} County, SC`, containedInPlace: { '@type': 'State', name: 'South Carolina' } }));

/** Mole control area: the two counties plus the whole city of North Augusta (004-G). */
export const moleAreas = () => [...countyAreas(), { '@type': 'City', name: 'North Augusta, SC' }];

/** Goose management area: the three counties plus the whole city of North Augusta (Kim, 30 Dec 2026). */
export const gooseAreas = () => [...GOOSE_COUNTIES.map((c) => ({ '@type': 'AdministrativeArea', name: `${c} County, SC`, containedInPlace: { '@type': 'State', name: 'South Carolina' } })), { '@type': 'City', name: 'North Augusta, SC' }];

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
      cat('Aiken County and Lexington County, SC only', countyAreas(), COUNTY_SERVICES),
      cat('Aiken County, Lexington County and North Augusta, SC only', moleAreas(), MOLE_SERVICES),
      cat('Aiken County, Lexington County, Richland County and North Augusta, SC only', gooseAreas(), GOOSE_SERVICES),
    ],
  };
}
