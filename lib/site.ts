// Single source of truth for business facts (client-attested — see GUARDRAILS.md).
export const SITE = {
  url: 'https://ck9ps.com',
  name: 'Coastal K9 and Pest Solutions',
  shortName: 'Coastal K9 and Pest Solutions',
  // Legal entity exactly as printed on SC license B0004241. The public brand name stays `name`.
  legalName: 'Coastal K9 & Pest Solutions LLC',
  // Former name (rebrand). Assignment 004-D (Kim, 20 Dec 2026): mentioned only as "UCPaWS has rebranded to Coastal K9 and Pest Solutions" (About page and /ucpaws/). Not in the footer or schema.
  formerName: 'UCPaWS',
  alternateNames: ['UCPaWS'],
  renamePath: '/ucpaws/',
  tagline: 'A unique pest company that goes beyond pest control using K9 technology. Detection first, every time.',
  phone: '803-226-3155',
  phoneHref: 'tel:+18032263155',
  smsHref: 'sms:+18032263155',
  email: 'Kim@ck9ps.com',
  // SC Pest Control Operator Business License (Kim sent the certificate 12 Dec 2026). Renews every calendar year: update `expires` each January.
  license: { number: 'B0004241', label: 'SC Pest Control Business License #B0004241', name: 'South Carolina Pest Control Operator Business License', issuer: "Clemson University's Department of Pesticide Regulation", issuerUrl: 'https://www.clemson.edu/public/regulatory/pesticide-regulation/licensing/index.html', expires: '2027-12-31' },
  // Insurance coverage confirmed current by Kim (12 Dec 2026). Footer says "Licensed and Insured"; homepage adds "fully insured". Never show policy numbers.
  insured: true,
  // Service-area business, not open to the public (Kim, 8 Dec 2026): the street is never shown on the site or in schema.
  address: { city: 'Windsor', region: 'SC', zip: '29856', country: 'US' },
  // Matches Kim's Google Business Profile hours (Kim, 13 Dec 2026: "Mon through Friday 8am-7pm. sat 10-3 Sunday 1-5"). Eastern time.
  hours: [
    { label: 'Monday–Friday', value: '8:00 AM – 7:00 PM', days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '19:00' },
    { label: 'Saturday', value: '10:00 AM – 3:00 PM', days: ['Saturday'], opens: '10:00', closes: '15:00' },
    { label: 'Sunday', value: '1:00 PM – 5:00 PM', days: ['Sunday'], opens: '13:00', closes: '17:00' },
  ],
  // Emergency line answered until midnight, NOT 24 hours (Kim, 24 Dec 2026; replaces the 004-G "24-hour" wording). Never say 24-hour or imply immediate dispatch.
  hotline: 'Emergency calls answered until midnight: 803-226-3155. Call for availability and scheduling. Routine service is booked during business hours.',
  hoursShort: 'Mon–Fri 8–7, Sat 10–3, Sun 1–5',
  // Count left off (listings audit, Dec 2026): the linked Google listing shows 9 reviews; 18 more sit on the closed UCPaWS listing until Google merges them.
  rating: { value: '5.0' },
  // Never use the maps.app.goo.gl share link here: it redirects to a URL that spells out the private street address (17 Dec 2026).
  // Google reviews: Kim's Coastal K9 and Pest Solutions Google Maps listing (Nov 26 2026). leaveReviewUrl = Kim's Google Business Profile "Ask for reviews" link (sent Nov 29 2026).
  readReviewsUrl: 'https://g.page/r/CRcfoVO_d_WOEBE',
  leaveReviewUrl: 'https://g.page/r/CRcfoVO_d_WOEBE/review',
  // BBB profile is still under the former name (Kim, 4 Dec 2026). A+, accredited since 3/14/2022.
  // NOT SHOWN anywhere (Assignment 004-D, 20 Dec 2026): restore the proof-strip line and schema sameAs only after BBB lists Coastal K9 and Pest Solutions and the profile is checked for accuracy and privacy.
  bbb: { url: 'https://www.bbb.org/us/sc/windsor/profile/education/urban-canine-pest-and-wildlife-solutions-0743-112922', listedAs: 'UCPaWS' },
  founder: {
    name: 'Kimberly Camera',
    jobTitle: 'Founder & Operations Field Director',
    url: '/about/',
    image: 'kim1',
    summary:
      'Retired FEMA K9 handler (US&R) with 28+ years handling working dogs, 15 of them in detection; CPDA and ICRWDA certified; licensed pest control technician.',
    // Kim's personal Facebook (Nov 29 2026), linked from her bio on /about/. The business Page stays in `social` below.
    sameAs: ['https://www.linkedin.com/in/kimberly-camera-7bb49b259/', 'https://www.facebook.com/share/1Dp7K8SPGU/'],
  },
  social: [
    { name: 'Facebook', url: 'https://www.facebook.com/Ck9ps' },
    { name: 'Instagram', url: 'https://www.instagram.com/coastalk9ps/' },
    // Kim's new Nextdoor business page (8 Dec 2026). The old 'Urban Canine...' Nextdoor page is being reported closed.
    { name: 'Nextdoor', url: 'https://nextdoor.com/pages/coastal-k9-and-pest-solutions-windsor-sc/' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/kimberly-camera-7bb49b259/' },
  ],
  credentials: [
    { abbr: 'CPDA', name: 'Canine Pest Detection Association', url: 'https://www.caninepestdetection.org/' },
    { abbr: 'ICRWDA', name: 'International Casino & Resort Working Dog Association', url: 'https://icrwda.org/' },
  ],
  logo: '/brand/logo.webp',
  areaServed: [
    'Aiken', 'North Augusta', 'Graniteville', 'Warrenville', 'New Ellenton', 'Beech Island', 'Jackson', 'Wagener', 'Windsor',
    'Salley', 'Edgefield', 'Trenton', 'Johnston', 'Barnwell', 'Williston', 'Blackville', 'Lexington', 'Cayce', 'West Columbia',
    'Columbia', 'Irmo', 'Batesburg-Leesville', 'Gilbert', 'Orangeburg',
    // scheduled (booked-ahead) markets, client-attested (Kim, 4 Dec 2026)
    'Charleston', 'Greenville',
  ],
} as const;

// Real Google reviews, quoted word for word from Kim's Coastal K9 and Pest Solutions listing (read 9 Dec 2026; Kim: "Add them").
// Shown next to the call buttons. Never marked up as Review/AggregateRating schema (Google ignores self-served reviews).
// "…" marks a cut; nothing is reworded.
export const REVIEWS = [
  { name: 'Jill M.', text: 'Have worked with Kim and Greg for several years for bedbug inspections and education. They are very professional and work hard to keep up to date on information and resources.' },
  { name: 'Todd L.', text: 'Extremely knowledgeable and very professional group. … Animals and handlers are top-notch' },
  { name: 'Marcus S.', text: 'I love working with these handlers and their dogs! The best in the business' },
];

export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

const SERVICE_AREAS = [
      { label: 'Aiken, SC', href: '/pest-control-aiken-south-carolina/' },
      { label: 'North Augusta, SC', href: '/pest-control-north-augusta-sc/' },
      { label: 'Graniteville, SC', href: '/pest-control-graniteville-sc/' },
      { label: 'Columbia, SC', href: '/columbia-sc-pest-control/' },
      { label: 'Lexington, SC', href: '/pest-control-lexington-sc/' },
      { label: 'West Columbia, SC', href: '/pest-control-west-columbia-sc/' },
      { label: 'Cayce, SC', href: '/pest-control-cayce-sc/' },
      { label: 'Irmo, SC', href: '/pest-control-irmo-sc/' },
      { label: 'Edgefield, SC', href: '/pest-control-edgefield-sc/' },
      { label: 'All Service Areas', href: '/service-areas/' },
    ];

const COMMERCIAL = [
  { label: 'Commercial Programs', href: '/commercial-pest-control/' },
  { label: 'Hotels & Hospitality', href: '/hotels-hospitality-pest-control/' },
  { label: 'Multifamily & Property Mgmt', href: '/multifamily-property-management-pest-control/' },
  { label: 'Restaurants & Food Service', href: '/restaurant-food-service-pest-control/' },
  { label: 'Warehouses & Distribution', href: '/warehouse-distribution-pest-control/' },
  { label: 'Healthcare & Senior Living', href: '/healthcare-senior-living-pest-control/' },
  { label: 'Food Processing & Manufacturing', href: '/food-processing-manufacturing-pest-control/' },
  { label: 'Schools & Student Housing', href: '/schools-student-housing-pest-control/' },
  { label: 'HOAs, Golf Courses & Campuses', href: '/hoa-golf-course-goose-management/' },
  { label: 'Offshore Oil Rigs', href: '/offshore-oil-rig-bed-bug-inspections/' },
  { label: 'Nationwide Services', href: '/nationwide-k9-rodent-detection/' },
];

// Menu is organised by the problem a customer has. ChatGPT audit (Dec 2026): trimmed for phones (no item listed twice,
// guides and galleries live in the footer and on their hub pages, so every page is still linked).
export const NAV: NavItem[] = [
  {
    label: 'Bed Bugs', href: '/bed-bug-control/', children: [
      { label: 'K9 Bed Bug Detection', href: '/bed-bug-control/' },
      { label: 'Bed Bug Treatment', href: '/bed-bug-treatment/' },
      { label: 'Vacation Rental & Event Inspections', href: '/tournament-week-rental-bed-bug-inspection/' },
    ],
  },
  {
    label: 'Rodents', href: '/rodent-control/', children: [
      { label: 'Rodent Control & Exclusion', href: '/rodent-control/' },
      { label: 'Chicken Coops & Barns', href: '/farm-rodent-control/' },
      { label: 'K9 Rodent Detection & Abatement', href: '/k9-rodent-detection-aiken-sc/' },
      { label: 'Plumbing Smoke Testing', href: '/rodent-smoke-testing/' },
      { label: 'Repairs & Exclusion', href: '/repairs/' },
      { label: 'Nationwide Services', href: '/nationwide-k9-rodent-detection/' },
    ],
  },
  {
    label: 'Birds & Geese', href: '/goose-control/', children: [
      { label: 'Canada Goose Management', href: '/goose-control/' },
      { label: 'Bird Control & Exclusion', href: '/bird-exclusion/' },
    ],
  },
  {
    label: 'Pest Control', href: '/pest-control/', children: [
      { label: 'Integrated Pest Management', href: '/pest-control/' },
      { label: 'Four Season Home Protection Plans', href: '/home-pest-plan/' },
      { label: 'Spider Control', href: '/spider-control/' },
      { label: 'Cockroach Control', href: '/cockroach-control/' },
      { label: 'Mosquito Control (No Fogging)', href: '/mosquito-control/' },
      { label: 'Fire Ant Control', href: '/fire-ant-control/' },
      { label: 'Fly Control', href: '/fly-control/' },
      { label: 'Mole Specialist (Aiken & Lexington Co., N. Augusta)', href: '/mole-control/' },
      { label: 'Armadillo Removal (Aiken & Lexington Co.)', href: '/wildlife-removal/' },
      { label: 'Bat Removal (Aiken & Lexington Co.)', href: '/bat-removal/' },
      { label: 'All Services', href: '/services/' },
    ],
  },
  { label: 'Commercial', href: '/commercial-pest-control/', children: COMMERCIAL },
  { label: 'Service Areas', href: '/service-areas/', children: SERVICE_AREAS },
  {
    label: 'About', href: '/about/', children: [
      { label: 'About Us', href: '/about/' },
      { label: 'Credentials You Can Trust', href: '/awards-and-recognition/' },
      { label: 'Media & Press', href: '/media-and-press/' },
      { label: 'Photos & Videos', href: '/k9-detection-video-library/' },
      { label: 'Blog', href: '/coastal-k9-blog/' },
      { label: 'Offers & Coupons', href: '/pest-control-coupons/' },
      { label: 'Contact Us', href: '/contact/' },
    ],
  },
];

export const FOOTER_GROUPS = [
  { title: 'Residential', links: [...NAV[0].children!.slice(0, 2), ...NAV[1].children!.slice(0, 3), { label: 'Rat & Mouse Control', href: '/rat-mouse-control/' }, ...NAV[2].children!.slice(0, 2), ...NAV[3].children!.slice(0, 4)] },
  { title: 'Commercial & Nationwide', links: [...COMMERCIAL.slice(1, 8), { label: 'Nationwide Services', href: '/nationwide-k9-rodent-detection/' }, { label: 'Food Processing Plants', href: '/nationwide-k9-rodent-detection/food-processing/' }, { label: 'Agriculture & Grain', href: '/nationwide-k9-rodent-detection/agriculture-grain/' }, { label: 'Norway Rat Burrow Mitigation', href: '/nationwide-k9-rodent-detection/norway-rat-burrow-mitigation/' }] },
  { title: 'Service Areas', links: SERVICE_AREAS },
  { title: 'Company', links: [...NAV[6].children!.slice(0, 3), { label: 'Image Gallery', href: '/coastal-k9-image-gallery/' }, { label: 'Video Gallery', href: '/k9-detection-video-library/' }, { label: 'Gulf Offshore Gallery', href: '/gulf-offshore-gallery/' }, { label: 'Blog', href: '/coastal-k9-blog/' }, { label: 'Pest Library', href: '/pest-library/' }, { label: 'Offers & Coupons', href: '/pest-control-coupons/' }, { label: 'Contact', href: '/contact/' }] },
];

// Breadcrumb parent per page kind
export const KIND_PARENT: Record<string, { label: string; href: string } | null> = {
  service: { label: 'Services', href: '/services/' },
  commercial: { label: 'Commercial', href: '/commercial-pest-control/' },
  nationwide: { label: 'Nationwide K9 Rodent', href: '/nationwide-k9-rodent-detection/' },
  'city-service': { label: 'Service Areas', href: '/service-areas/' },
  city: { label: 'Service Areas', href: '/service-areas/' },
  neighborhood: { label: 'Aiken', href: '/pest-control-aiken-south-carolina/' },
  pest: { label: 'Pest Library', href: '/pest-library/' },
  post: { label: 'Blog', href: '/coastal-k9-blog/' },
  rename: { label: 'About', href: '/about/' },
};
