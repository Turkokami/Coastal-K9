import { SITE } from './site';
import { MEDIA, Page, plain, PAGES } from './content';
import { offerCatalog, SERVICE_TIER } from './territory';

const U = (p: string) => SITE.url + p;
export const LB_ID = U('/#localbusiness');
export const WEBSITE_ID = U('/#website');
export const PERSON_ID = U('/about/#kimberly-camera');

function abs(src: string) { return src.startsWith('http') ? src : U(src); }

export function imageNode(name: string | null | undefined, pageUrl: string) {
  const m = name ? MEDIA[name] : undefined;
  const src = m ? m.sizes[m.sizes.length - 1].src : '/brand/og-default.jpg';
  return {
    '@type': 'ImageObject', '@id': pageUrl + '#primaryimage', url: abs(src), contentUrl: abs(src),
    width: m?.w ?? 1200, height: m?.h ?? 630, caption: m?.alt || SITE.name,
    ...(m?.credit
      ? { creditText: m.credit.text, creator: { '@type': 'Person', name: m.credit.author }, license: m.credit.license, acquireLicensePage: m.credit.href }
      : { creditText: SITE.name, copyrightNotice: `© ${SITE.name}` }),
  };
}

export function coreNodes() {
  return [
    {
      '@type': ['LocalBusiness', 'ProfessionalService'], '@id': LB_ID, name: SITE.name, alternateName: [...SITE.alternateNames], url: U('/'),
      logo: { '@type': 'ImageObject', url: U(SITE.logo) }, image: U('/brand/og-default.jpg'),
      slogan: SITE.tagline,
      description: 'Family-owned and woman-owned K9 detection and pest solutions company in Windsor, SC, with certified detection dogs — general pest control within about 50 miles of Windsor (Aiken, North Augusta, Graniteville, Columbia and Lexington), bed bug treatment, K9 goose management, bird exclusion, mole control and armadillo removal and exclusion across South Carolina, plus K9 bed bug inspections, falconry bird abatement (through a qualified partner) and all rodent services (K9 rodent detection and abatement, rat and mouse control, farm and agricultural rodent control, rodent exclusion and repairs, and plumbing smoke testing) nationwide.',
      telephone: '+1-' + SITE.phone, email: SITE.email, priceRange: '$$',
      address: { '@type': 'PostalAddress', addressLocality: SITE.address.city, addressRegion: SITE.address.region, postalCode: SITE.address.zip, addressCountry: SITE.address.country },
      openingHoursSpecification: SITE.hours.filter((h) => h.days.length).map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.days, opens: h.opens, closes: h.closes })),
      areaServed: SITE.areaServed.map((c) => ({ '@type': 'City', name: c.includes(',') ? c : `${c}, SC` })),
      founder: { '@id': PERSON_ID },
      foundingDate: '2020',
      legalName: SITE.legalName,
      identifier: { '@type': 'PropertyValue', propertyID: 'SC Pest Control Business License', value: SITE.license.number },
      hasCredential: { '@type': 'EducationalOccupationalCredential', credentialCategory: 'license', name: SITE.license.name, identifier: SITE.license.number, validIn: { '@type': 'AdministrativeArea', name: 'South Carolina' }, recognizedBy: { '@type': 'GovernmentOrganization', name: SITE.license.issuer, url: SITE.license.issuerUrl } },
      // the business's own profiles plus its Google Maps listing; Kim's personal LinkedIn stays on the founder node
      hasMap: SITE.readReviewsUrl,
      sameAs: [...SITE.social.filter((s) => s.name !== 'LinkedIn').map((s) => s.url), SITE.readReviewsUrl, SITE.bbb.url],
      knowsAbout: ['Canine scent detection', 'Bed bug detection', 'Rodent detection', 'Mole control', 'Norway rat burrow mitigation', 'Integrated pest management', 'Canada goose management', 'Bird exclusion', 'Rodent exclusion'],
      // Revision 3-B.4: cumulative service territories (Kim, 13 Dec 2026) — nationwide, plus South Carolina, plus the ~50-mile local area
      hasOfferCatalog: offerCatalog(),
    },
    { '@type': 'WebSite', '@id': WEBSITE_ID, url: U('/'), name: SITE.name, publisher: { '@id': LB_ID }, inLanguage: 'en-US' },
    {
      '@type': 'Person', '@id': PERSON_ID, name: SITE.founder.name, alternateName: 'Kim Camera', jobTitle: SITE.founder.jobTitle, url: U('/about/'),
      worksFor: { '@id': LB_ID }, description: SITE.founder.summary, sameAs: SITE.founder.sameAs,
      hasCredential: SITE.credentials.map((c) => ({ '@type': 'EducationalOccupationalCredential', name: `${c.abbr} — ${c.name}`, recognizedBy: { '@type': 'Organization', name: c.name, url: c.url } })),
      knowsAbout: ['Canine scent detection', 'FEMA urban search and rescue canine handling', 'Wildlife biology', 'Integrated pest management'],
      // press coverage of Kim (also linked from /media-and-press/), incl. the UCPaWS-era ACPUB talk
      subjectOf: [
        { '@type': 'NewsArticle', name: 'Kimberly Camera, Canine Team are Hot on Rodent Trails', url: 'https://www.pctonline.com/news/kimberly-camera-canine-team-are-hot-on-rodent-trails/', publisher: { '@type': 'Organization', name: 'Pest Control Technology' } },
        { '@type': 'CreativeWork', name: 'Kimberly Camera Reflects on Receiving a 2026 NPMA Impact Award', url: 'https://www.pctonline.com/media/kimberly-camera-reflects-on-receiving-a-npma-impact-award/', publisher: { '@type': 'Organization', name: 'Pest Control Technology' } },
      ],
    },
  ];
}

export function breadcrumbNode(url: string, crumbs: { label: string; href: string }[]) {
  return {
    '@type': 'BreadcrumbList', '@id': url + '#breadcrumb',
    itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.label, item: U(c.href) })),
  };
}

const REVIEWED_KINDS = new Set(['service', 'commercial', 'nationwide', 'city-service', 'city', 'neighborhood', 'post', 'pest']);
const SERVICE_KINDS = new Set(['service', 'commercial', 'nationwide', 'city-service', 'city', 'neighborhood']);
/** County for each town page, so a town's Service node names the town, not the whole region (Keystone audit, Dec 2026). */
const COUNTY: Record<string, string> = {
  Aiken: 'Aiken', 'Beech Island': 'Aiken', Graniteville: 'Aiken', Jackson: 'Aiken', 'New Ellenton': 'Aiken', 'North Augusta': 'Aiken',
  Salley: 'Aiken', Wagener: 'Aiken', Warrenville: 'Aiken', Windsor: 'Aiken', Barnwell: 'Barnwell', Blackville: 'Barnwell', Williston: 'Barnwell',
  Edgefield: 'Edgefield', Johnston: 'Edgefield', Trenton: 'Edgefield', Lexington: 'Lexington', Cayce: 'Lexington', 'West Columbia': 'Lexington',
  Gilbert: 'Lexington', Irmo: 'Lexington', 'Batesburg-Leesville': 'Lexington', Columbia: 'Richland', Orangeburg: 'Orangeburg',
  Charleston: 'Charleston', Greenville: 'Greenville',
};
const county = (town: string) => (COUNTY[town] ? { containedInPlace: { '@type': 'AdministrativeArea', name: `${COUNTY[town]} County, SC` } } : {});
const CITY_SERVICE_TYPE: Record<string, string> = {
  'bird-control': 'Bird control and exclusion', 'goose-control': 'Canada goose management',
  'k9-bed-bug-detection': 'K9 bed bug detection', 'k9-rodent-detection': 'K9 rodent detection',
};
/** The service a page offers, in plain words (the hero eyebrow is a display label, not a service type). */
function serviceType(p: Page): string {
  // Revision 3-B.4: a page can name its own service type, e.g. Charleston/Greenville offer specialty services only (no general pest control).
  const own = (p as Page & { serviceType?: string }).serviceType;
  if (own) return own;
  if (p.kind === 'city' || p.kind === 'neighborhood') return 'Pest control';
  if (p.citySvc && CITY_SERVICE_TYPE[p.citySvc.service]) return CITY_SERVICE_TYPE[p.citySvc.service];
  return plain(p.h1).replace(/\s+(in|for|across)\s+.*$/i, '').replace(/\s*[—–:|].*$/, '').trim();
}
function areaServed(p: Page) {
  const h1 = plain(p.h1);
  // Rev 3-B.3: rodent exclusion is a nationwide service (Kim, 13 Dec 2026).
  if (p.path === '/repairs/') return { '@type': 'Country', name: 'United States' };
  if (p.citySvc) {
    const town = p.citySvc.city.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    return { '@type': 'City', name: `${town}, SC`, ...county(town) };
  }
  if (p.kind === 'city') {
    const town = h1.replace(/^.* in /, '').replace(/,\s*(SC|South Carolina)$/, '');
    return { '@type': 'City', name: `${town}, SC`, ...county(town) };
  }
  if (p.kind === 'neighborhood') {
    const place = h1.replace(/^Pest Control (in|on|at) (the )?/, '').replace(/,\s*SC$/, '').replace(/ and the Rentals Around It$/, '');
    return { '@type': 'Place', name: `${place}, SC`, containedInPlace: { '@type': 'AdministrativeArea', name: 'Aiken County, SC' } };
  }
  if (p.kind === 'nationwide') return { '@type': 'Country', name: 'United States' };
  // Final 3-B.5: single-service pages follow the territory matrix (all rodent services and K9 bed bug inspections nationwide).
  if (SERVICE_TIER[p.path] === 'nationwide') return { '@type': 'Country', name: 'United States' };
  if (SERVICE_TIER[p.path] === 'sc') return { '@type': 'State', name: 'South Carolina' };
  if (p.area === 'United States') return { '@type': 'Country', name: 'United States' };
  if (p.area === 'South Carolina') return { '@type': 'State', name: 'South Carolina' };
  // Final 3-B.5: industry pages cover every tier (K9 and rodent work nationwide); the per-tier areas are in the Service's hasOfferCatalog.
  if (p.kind === 'commercial') return { '@type': 'Country', name: 'United States' };
  return { '@type': 'AdministrativeArea', name: 'CSRA and South Carolina Midlands' };
}

export function pageGraph(p: Page, crumbs: { label: string; href: string }[]) {
  const url = U(p.path);
  const graph: any[] = [...coreNodes()];
  const webpage: any = {
    '@type': p.kind === 'about' ? 'AboutPage' : p.kind === 'contact' ? 'ContactPage' : p.kind.startsWith('hub') || p.kind === 'gallery' || p.kind === 'videos' ? 'CollectionPage' : 'WebPage',
    '@id': url + '#webpage', url, name: p.title, description: p.description, isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': LB_ID }, primaryImageOfPage: { '@id': url + '#primaryimage' }, breadcrumb: { '@id': url + '#breadcrumb' },
    inLanguage: 'en-US', dateModified: p.modified ? p.modified + 'Z' : undefined,
  };
  if (p.kind === 'about') webpage.mainEntity = { '@id': PERSON_ID };
  // Kim reviews the pages that carry the visible byline (service, commercial, town, blog and library pages)
  if (REVIEWED_KINDS.has(p.kind)) { webpage.reviewedBy = { '@id': PERSON_ID }; if (p.modified) webpage.lastReviewed = p.modified.slice(0, 10); }
  graph.push(webpage, imageNode(p.heroImage, url), breadcrumbNode(url, crumbs));

  // Partner services (falconry, Assignment 002) are arranged by us but not provided by us, so no Service node names us as provider.
  if (SERVICE_KINDS.has(p.kind) && !p.partner) {
    graph.push({
      '@type': 'Service', '@id': url + '#service', name: plain(p.h1), url, description: p.description,
      provider: { '@id': LB_ID }, serviceType: serviceType(p), areaServed: areaServed(p), ...(p.kind === 'commercial' && !SERVICE_TIER[p.path] && !p.area ? { hasOfferCatalog: offerCatalog() } : {}),
      mainEntityOfPage: { '@id': url + '#webpage' },
    });
  }
  if (p.kind === 'post' || p.kind === 'pest') {
    graph.push({
      '@type': p.kind === 'post' ? 'BlogPosting' : 'Article', '@id': url + '#article', headline: plain(p.h1).slice(0, 110), description: p.description,
      author: { '@id': LB_ID }, publisher: { '@id': LB_ID }, image: { '@id': url + '#primaryimage' },
      datePublished: p.date ? p.date + 'Z' : undefined, dateModified: p.modified ? p.modified + 'Z' : undefined,
      mainEntityOfPage: { '@id': url + '#webpage' }, inLanguage: 'en-US',
      citation: p.citations.length ? p.citations.map((c) => ({ '@type': 'CreativeWork', name: c.name, url: c.url })) : undefined,
    });
  }
  // Conditional: FAQPage only where the Q&A is visible on the page.
  // Hubs: ItemList of the pages they index
  const hubKinds: Record<string, string> = { 'hub-blog': 'post', 'hub-pests': 'pest', 'hub-areas': 'city' };
  if (hubKinds[p.kind]) {
    const items = PAGES.filter((x) => x.kind === hubKinds[p.kind]);
    webpage.mainEntity = { '@id': url + '#itemlist' };
    graph.push({ '@type': 'ItemList', '@id': url + '#itemlist', numberOfItems: items.length,
      itemListElement: items.map((x, i) => ({ '@type': 'ListItem', position: i + 1, url: U(x.path), name: plain(x.h1) })) });
  }
  if (p.faqs.length >= 2) {
    graph.push({
      '@type': 'FAQPage', '@id': url + '#faq',
      mainEntity: p.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: plain(f.a) } })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}
