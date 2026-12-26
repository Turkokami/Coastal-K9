import pagesJson from '@/content/pages.json';
import mediaJson from '@/content/media.json';
import galleryJson from '@/content/gallery.json';
import altJson from '@/content/alt-overrides.json';
import contentDates from '@/content/content-dates.json';
import descOverrides from '@/content/description-overrides.json';
import { ICONS } from './icons';

export type Hero = {
  eyebrow?: string; h1?: string; lead?: string; meta?: string;
  badges?: string[]; ctas?: { label: string; href: string }[];
};
export type Page = {
  path: string; slug: string; wpType: string; kind: string; title: string; description: string;
  h1: string; hero: Hero; heroImage: string | null; banner?: string[]; bannerVideo?: string; bannerAfterHero?: boolean; bannerVideoLabel?: string; bannerVideoCaption?: string; bannerPhoto?: string; heroVideo?: string; heroVideoLabel?: string; body: string; faqs: { q: string; a: string }[];
  toc: { id: string; text: string }[]; citations: { name: string; url: string }[]; images: string[];
  date: string; modified: string; excerpt: string; words: number; noindex: boolean;
  citySvc?: { service: string; city: string };
  /** The body sets the order of every section on the page: founder, reviews and request-form blocks go where `<!--block:name-->` sits (Aiken page, Kim, 25 Dec 2026). */
  ownBlocks?: boolean;
  /** Delivered by a partner, not by Coastal K9 and Pest Solutions: no Service node naming us as provider. */
  partner?: boolean;
  /** Service area for the Service schema when it is wider than the CSRA/Midlands default: 'South Carolina' or 'United States' (nationwide K9 detection) (Revision 3-B). */
  area?: string;
};
// credit: required attribution for photos used under a Creative Commons licence (shown under the image)
export type Media = { alt: string; w: number; h: number; sizes: { w: number; h: number; src: string }[]; credit?: { text: string; author: string; href: string; license: string; licenseName: string } };

/** When each page's on-page text last changed in this repo (tools/content-dates.py). The WordPress
 *  `modified` date stays when it is later; otherwise the repo date wins, so "Updated", dateModified and
 *  the sitemap lastmod never predate the text a visitor reads. */
const TEXT_DATES = contentDates as Record<string, string>;
/** Rewritten meta descriptions (content/description-overrides.json) win over the legacy ones. */
const DESC = descOverrides as Record<string, string>;
export const PAGES = (pagesJson as unknown as Page[]).map((p) => {
  const d = TEXT_DATES[p.path];
  const q = DESC[p.path] ? { ...p, description: DESC[p.path] } : p;
  return d && (!q.modified || d > q.modified) ? { ...q, modified: d } : q;
});
export const MEDIA = mediaJson as unknown as Record<string, Media>;
export const GALLERY = galleryJson as unknown as string[];
/** Alt text written from looking at each photo (replaces the generic/inaccurate legacy alts). */
const ALT = altJson as Record<string, string>;

const BY_PATH = new Map(PAGES.map((p) => [p.path, p]));
export const getPage = (path: string) => BY_PATH.get(path);
export const byKind = (kind: string) => PAGES.filter((p) => p.kind === kind);

/** Paths that exist on the new site (used to neutralise dead links in legacy copy). */
const LIVE = new Set(PAGES.filter((p) => p.kind !== 'redirect').map((p) => p.path));
const LINK_FIX: Record<string, string> = {
  '/pest-control-columbia-pest-control-sc/': '/columbia-sc-pest-control/',
  '/bed-bugs-hotels-multifamily-playbook/': '/hotels-hospitality-pest-control/',
  '/nationwide-rodent-mitigation/': '/nationwide-k9-rodent-detection/',
  '/profile/kim-camera/': '/about/',
};

export function img(name: string | null | undefined) {
  return name ? MEDIA[name] : undefined;
}

export function imgTag(name: string, alt?: string, opts: { eager?: boolean; sizes?: string; cls?: string } = {}) {
  const m = MEDIA[name];
  if (!m) return '';
  const srcset = m.sizes.map((s) => `${s.src} ${s.w}w`).join(', ');
  const a = (ALT[name] ?? alt ?? m.alt ?? '').replace(/"/g, '&quot;');
  const largest = m.sizes[m.sizes.length - 1];
  return `<img src="${largest.src}" srcset="${srcset}" sizes="${opts.sizes ?? '(max-width: 900px) 100vw, 860px'}" width="${largest.w}" height="${largest.h}" alt="${a}" ${opts.eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"${opts.cls ? ` class="${opts.cls}"` : ''}>`;
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** Turn the sanitised legacy body into production HTML. */
export function renderBody(html: string): string {
  let out = html;
  // images
  out = out.replace(/<img([^>]*?)src="media:([^"]+)"([^>]*)>/g, (_m, a, name, b) => {
    const alt = (/alt="([^"]*)"/.exec(a + b) || [])[1];
    return imgTag(name, alt ? alt.replace(/&amp;/g, '&') : undefined);
  });
  // gallery thumbnails render ~220px wide — let the browser pick the 640w file, not 1280w
  out = out.replace(/<figure class="k-gallery">[\s\S]*?<\/figure>\s*<\/figure>|<figure class="k-gallery">[\s\S]*?(?=<h2|$)/g, (blk) =>
    blk.replace(/sizes="[^"]*"/g, 'sizes="(max-width: 600px) 50vw, 240px"'));
  // remote images that were not migrated (badges hosted elsewhere) – lazy + decoding
  out = out.replace(/<img(?![^>]*loading=)([^>]*)>/g, '<img loading="lazy" decoding="async"$1>');
  // YouTube iframes -> click-to-load facade (no third-party JS until the visitor asks)
  out = out.replace(/<iframe[^>]*src="https:\/\/www\.youtube(?:-nocookie)?\.com\/embed\/([\w-]{11})[^"]*"[^>]*>\s*<\/iframe>/g,
    (_m, id) => `<figure class="k-ytfig"><div class="k-yt" data-yt="${id}" data-title="${VIDEO_TITLES[id] ?? 'Coastal K9 and Pest Solutions video'}"><button type="button" aria-label="Play video: ${VIDEO_TITLES[id] ?? 'Coastal K9 and Pest Solutions video'}"><img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy" width="480" height="360"><span class="k-yt-play" aria-hidden="true"></span></button></div><figcaption>${VIDEO_TITLES[id] ?? 'Coastal K9 and Pest Solutions video'}</figcaption></figure>`);
  // other iframes (maps) – lazy
  out = out.replace(/<iframe(?![^>]*loading=)/g, '<iframe loading="lazy"');
  // icons
  out = out.replace(/<span aria-hidden="true" class="k-ic" data-icon="([^"]+)"><\/span>/g, (_m, n) => icon(n));
  // internal links: fix known moves; neutralise links to pages that do not exist (legacy 404s)
  out = out.replace(/<a href="(\/[^"#]*)(#[^"]*)?"([^>]*)>([\s\S]*?)<\/a>/g, (m, path, hash = '', rest, inner) => {
    if (/^\/(media|wp-content|brand)\//.test(path) || /\.\w{2,4}$/.test(path)) return m;
    const fixed = LINK_FIX[path] ?? path;
    if (fixed === '/' || LIVE.has(fixed)) return `<a href="${fixed}${hash}"${rest}>${inner}</a>`;
    return `<span class="k-deadlink">${inner}</span>`;
  });
  // external links open safely
  out = out.replace(/<a href="(https?:\/\/[^"]+)" rel="noopener">/g, '<a href="$1" rel="noopener" target="_blank">');
  // tables: wrap for horizontal scroll on phones
  out = out.replace(/<table/g, '<div class="k-tablewrap" role="region" aria-label="Comparison table" tabindex="0"><table').replace(/<\/table>/g, '</table></div>');
  return out;
}

// Generic, topic-relevant titles for the YouTube embeds (no published titles were available).
const VIDEO_TITLES: Record<string, string> = {
  x5htvQ2lEtE: 'K9 detection in action', LGmStZNv2dA: 'Revolutionizing pest control with dogs: Kim Camera', U0opRCsZjPQ: 'Inside a Coastal K9 and Pest Solutions inspection',
  rXHDCYilQBQ: 'Pest Perspectives podcast: detection dogs for bed bugs, rodents and wildlife', H0NAGMj7Ir4: 'Behind the scenes at Coastal K9 and Pest Solutions',
};
export function icon(name: string) {
  const d = ICONS[name] ?? ICONS['paw'];
  return `<svg class="k-ic" aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
}

export function plain(s: string) {
  return (s || '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#8217;|&rsquo;/g, '’').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
}

export { esc };

/** Related pages for internal linking. */
export const TOPICS: { key: string; label: string; test: RegExp }[] = [
  { key: 'bed-bugs', label: 'Bed bugs', test: /bed.?bug/i },
  { key: 'rodents', label: 'Rats, mice & burrows', test: /rodent|rat\b|rats|burrow|mouse|mice/i },
  { key: 'bats', label: 'Bats', test: /\bbats?\b|white-nose/i },
  { key: 'geese-birds', label: 'Geese & birds', test: /goose|geese|bird/i },
  { key: 'spiders', label: 'Spiders', test: /spider/i },
  { key: 'k9', label: 'Detection dogs & commercial compliance', test: /.*/ },
];
export const postTopic = (p: Page) => TOPICS.find((t) => t.test.test(p.h1 + ' ' + p.path))!.key;

export const PEST_GROUPS: { label: string; slugs: string[] }[] = [
  { label: 'Bed bugs & rodents — our detection dogs’ specialty', slugs: ['bed-bug', 'norway-rat', 'roof-rat', 'house-mouse'] },
  { label: 'Cockroaches', slugs: ['german-cockroach', 'american-cockroach', 'smokybrown-cockroach', 'oriental-cockroach', 'brown-banded-cockroach', 'asian-cockroach', 'florida-woods-cockroach'] },
  { label: 'Ants', slugs: ['red-imported-fire-ant', 'odorous-house-ant', 'carpenter-ant', 'pharaoh-ant', 'argentine-ant', 'pavement-ant', 'ghost-ant', 'acrobat-ant', 'little-black-ant', 'crazy-ant'] },
  { label: 'Birds & geese', slugs: ['canada-goose', 'pigeon', 'european-starling', 'house-sparrow'] },
  { label: 'Moles', slugs: ['eastern-mole'] },
  { label: 'Stinging insects', slugs: ['yellowjacket', 'paper-wasp', 'bald-faced-hornet', 'european-hornet', 'honey-bee', 'carpenter-bee', 'bumble-bee', 'mud-dauber', 'cicada-killer', 'velvet-ant'] },
  { label: 'Ticks', slugs: ['lone-star-tick', 'american-dog-tick', 'blacklegged-tick', 'brown-dog-tick', 'gulf-coast-tick', 'asian-longhorned-tick'] },
  { label: 'Fleas', slugs: ['cat-flea', 'dog-flea', 'oriental-rat-flea', 'sticktight-flea'] },
  { label: 'Mosquitoes', slugs: ['asian-tiger-mosquito'] },
  { label: 'Spiders', slugs: ['black-widow-spider', 'brown-recluse-spider', 'brown-widow-spider', 'wolf-spider', 'common-house-spider', 'cellar-spider', 'jumping-spider', 'yellow-garden-spider', 'golden-silk-orbweaver', 'joro-spider', 'southern-house-spider', 'fishing-spider'] },
  { label: 'Occasional invaders', slugs: ['silverfish', 'house-fly'] },
  { label: 'Look-alikes: how to tell them apart', slugs: ['smokybrown-vs-american-cockroach', 'german-vs-asian-cockroach', 'brown-widow-vs-black-widow', 'brown-recluse-vs-southern-house-spider', 'carpenter-bee-vs-bumble-bee', 'yellowjacket-vs-paper-wasp', 'norway-rat-vs-roof-rat', 'blacklegged-tick-vs-american-dog-tick'] },
  { label: 'Invasive species — not native to South Carolina', slugs: ['red-imported-fire-ant', 'asian-tiger-mosquito', 'european-starling', 'house-sparrow', 'pigeon', 'german-cockroach', 'american-cockroach', 'norway-rat', 'roof-rat', 'house-mouse', 'argentine-ant', 'pavement-ant', 'ghost-ant', 'crazy-ant', 'smokybrown-cockroach', 'oriental-cockroach', 'brown-banded-cockroach', 'asian-cockroach', 'european-hornet', 'brown-widow-spider', 'joro-spider', 'asian-longhorned-tick', 'oriental-rat-flea'] },
];

// Hand-picked related pages where the automatic pick doesn't fit (fix-first review, Dec 2026).
const RELATED_PICKS: Record<string, string[]> = {
  // Assignment 005: the two county hubs show nearby towns, not the first cities in the alphabet
  '/pest-control-aiken-south-carolina/': ['/pest-control-graniteville-sc/', '/pest-control-warrenville-sc/', '/pest-control-new-ellenton-sc/', '/pest-control-windsor-sc/', '/pest-control-beech-island-sc/', '/pest-control-north-augusta-sc/'],
  '/pest-control-lexington-sc/': ['/pest-control-west-columbia-sc/', '/pest-control-cayce-sc/', '/pest-control-irmo-sc/', '/pest-control-gilbert-sc/', '/pest-control-batesburg-leesville-sc/', '/columbia-sc-pest-control/'],
  // Assignment 004-A: the bat page links the related exclusion services and the two most practical bat articles
  '/bat-removal/': ['/wildlife-removal/', '/rodent-control/', '/bird-exclusion/', '/repairs/', '/why-is-aiken-county-suddenly-full-of-bats/', '/bat-nest-boxes-why-bats-matter/'],
  '/tournament-week-rental-bed-bug-inspection/': ['/bed-bug-control/', '/bed-bug-treatment/', '/hotels-hospitality-pest-control/', '/k9-bed-bug-detection-aiken-sc/', '/k9-bed-bug-detection-north-augusta-sc/'],
};

export function related(p: Page, n = 6): Page[] {
  const pool = (k: string) => PAGES.filter((x) => x.kind === k && x.path !== p.path);
  let list: Page[] = [];
  if (RELATED_PICKS[p.path]) list = RELATED_PICKS[p.path].map((x) => PAGES.find((y) => y.path === x)).filter((x): x is Page => !!x);
  else if (p.kind === 'city-service' && p.citySvc) {
    list = [
      ...PAGES.filter((x) => x.citySvc?.city === p.citySvc!.city && x.path !== p.path),
      ...PAGES.filter((x) => x.citySvc?.service === p.citySvc!.service && x.path !== p.path),
    ];
  } else if (p.kind === 'neighborhood') list = pool('neighborhood');
  else if (p.kind === 'city') list = pool('city');
  else if (p.kind === 'pest') {
    // Start the group list just after this page and wrap around, so every entry in a group is linked from its neighbours
    // (site audit, Dec 2026: entries late in a group were only reachable from the pest library index).
    const g = PEST_GROUPS.find((g) => g.slugs.some((x) => p.path === `/pest-library/${x}/`));
    const all = pool('pest');
    const slugs = g ? g.slugs : [];
    const i = slugs.findIndex((x) => p.path === `/pest-library/${x}/`);
    const order = i < 0 ? slugs : [...slugs.slice(i + 1), ...slugs.slice(0, i)];
    const inGroup = order.map((y) => all.find((x) => x.path === `/pest-library/${y}/`)).filter((x): x is Page => !!x);
    list = [...inGroup, ...all.filter((x) => !slugs.some((y) => x.path === `/pest-library/${y}/`))];
  }
  else if (p.kind === 'post') {
    // Same wrap-around for blog topics, so every post in a topic gets related links (site audit, Dec 2026).
    const t = postTopic(p); const all = pool('post'); const same = PAGES.filter((x) => x.kind === 'post' && postTopic(x) === t);
    const i = same.findIndex((x) => x.path === p.path);
    const order = (i < 0 ? same : [...same.slice(i + 1), ...same.slice(0, i)]).filter((x) => x.path !== p.path);
    list = [...order, ...all.filter((x) => postTopic(x) !== t)];
  }
  else if (p.kind === 'commercial') list = pool('commercial');
  else if (p.kind === 'nationwide') list = pool('nationwide');
  else if (p.kind === 'service') {
    // bed bug services only show on bed bug pages (Kim, Nov 2026: keep bed bugs off the bat removal page etc.)
    const bb = (x: Page) => /bed.?bug/i.test(x.path);
    list = pool('service').filter((x) => bb(x) === bb(p) || bb(p));
  }
  const seen = new Set<string>();
  return list.filter((x) => (seen.has(x.path) ? false : (seen.add(x.path), true))).slice(0, n);
}

export const shortTitle = (p: Page) => plain(p.h1 || p.title).replace(/\s*[—–|].*$/, '');

const BRAND = ' | Coastal K9 and Pest Solutions';
const TITLE_OVERRIDES: Record<string, string> = {
  '/commercial-pest-compliance-in-south-carolina/': 'Commercial Pest Compliance in SC: What Auditors Check',
  '/white-nose-syndrome/': 'White-Nose Syndrome in South Carolina Bats: What to Know',
  '/banana-spider-in-south-carolina-the-beneficial-giant-in-your-backyard/': 'Banana Spiders in SC: Identification, Bites & When to Act',
  '/bird-control-north-augusta-sc/': 'Bird Control in North Augusta, SC: Pigeons & Starlings',
  // Keyword pass (Kim, 30 Nov 2026): use the phrases people search, e.g. removal and inspection.
  '/rodent-control/': 'Rodent Exterminator: Control, Removal & Trapping, Aiken SC',
  // Revision 3-B (13 Dec 2026): detection intent on the K9 page, exterminator/treatment intent on the treatment page.
  '/bed-bug-control/': 'K9 Bed Bug Inspection: Sniffing Dog Detection, Aiken SC',
  '/bed-bug-treatment/': 'Bed Bug Exterminator & Treatment in Aiken, SC',
  '/hotels-hospitality-pest-control/': 'Hotel Bed Bug Inspections with K9s in South Carolina',
  '/services/': 'Our Services: Bed Bug & Rodent Specialists',
  '/k9-rodent-detection-aiken-sc/': 'Rat & Mouse Exterminator in Aiken, SC, with K9s',
  '/k9-bed-bug-detection-aiken-sc/': 'K9 Bed Bug Detection & Inspection in Aiken, SC',
  '/k9-rodent-detection-columbia-sc/': 'Rat & Mouse Removal in Columbia, SC',
  '/k9-bed-bug-detection-columbia-sc/': 'K9 Bed Bug Detection & Inspection in Columbia, SC',
  '/k9-rodent-detection-lexington-sc/': 'Rat & Mouse Removal in Lexington, SC',
  '/k9-bed-bug-detection-lexington-sc/': 'K9 Bed Bug Detection & Inspection in Lexington, SC',
  '/k9-rodent-detection-north-augusta-sc/': 'K9 Rodent Detection & Rat and Mouse Removal in North Augusta, SC', // Assignment 004-D (Kim, 20 Dec 2026)
  '/k9-bed-bug-detection-north-augusta-sc/': 'K9 Bed Bug Detection & Inspection in North Augusta, SC',
  '/pest-control-graniteville-sc/': 'Pest Control & Rodent Removal in Graniteville, SC',
  '/pest-library/eastern-mole/': 'Eastern Mole: Signs, Look-Alikes & Control',
  '/mole-control/': 'Mole Control in Aiken & Lexington Counties, SC',
  '/restaurant-food-service-pest-control/': 'Restaurant Pest Control, Aiken & N. Augusta',
  // Kim, 18 Dec 2026: stop this page competing with the Aiken town page for "pest control aiken sc".
  '/pest-control/': 'Home Pest Control: Ants, Roaches, Spiders & Wasps',
  '/rat-mouse-control/': 'Rats in the Attic or Mice in the Walls? Aiken SC',
  '/bird-exclusion/': 'Bird Control & Exclusion, Aiken SC',
  '/goose-control/': 'Canada Goose Control in South Carolina', // Revision 3-B: statewide goose policy
  '/hoa-golf-course-goose-management/': 'Goose Management for HOAs & Golf Courses in SC',
  '/repairs/': 'Rodent Exclusion & Repairs, Nationwide and SC',
  '/coastal-k9-blog/': 'K9 Detection & Pest Control Blog',
  '/norway-rat-burrow-mitigation/': 'Norway Rat Burrows: Signs, Behavior & Prevention',
  '/nationwide-k9-rodent-detection/norway-rat-burrow-mitigation/': 'Commercial Norway Rat Burrow Mitigation with K9s',
  '/rodent-control-for-warehouses/': 'Why Bait Alone Fails in Warehouses',
  '/nationwide-k9-rodent-detection/food-processing/': 'Nationwide K9 Rodent Detection, Food Plants',
  '/food-processing-manufacturing-pest-control/': 'Food Plant Pest Control & K9 Rodent Detection',
  '/brown-recluse-spiders-natural-history-behavior-and-the-truth-about-south-carolina/': 'Brown Recluse in South Carolina: How to Identify It',
  '/signs-of-bed-bugs-in-your-south-carolina-home-and-what-to-do-next/': 'Signs of Bed Bugs in Your SC Home and What to Do',
  '/k9-bed-bug-inspections-for-healthcare-facilities/': 'K9 Bed Bug Inspections for Healthcare & Senior Living',
  '/bird-control-for-commercial-rooftops/': 'Bird Control for Commercial Rooftops & Loading Docks',
  '/10-questions-about-selecting-training-and-hiring-detection-dogs/': '10 Questions About Hiring Detection Dogs',
  '/14-questions-about-bed-bug-treatment-prevention-and-protection/': '14 Questions About Bed Bug Treatment & Prevention',
  '/black-widow-spiders-in-aiken-county/': 'Black Widow Spiders in Aiken County',
  '/k9-bed-bug-inspections-for-hotels/': 'Hotel Bed Bug Inspections with K9 Teams: A Manager’s Guide',
  '/rodent-smoke-testing/': 'Plumbing Smoke Testing for Rodents & Sewer Rats',
  '/goose-control-for-hoas-parks-schools/': 'Goose Control for HOAs, Parks & Schools',
  '/fire-ant-control/': 'Fire Ant Control & Treatment in Aiken, SC',
  // Deep dive (3 Dec 2026): give overlapping pages their own search, add farm, tick and exterminator phrases.
  '/pest-control-aiken-south-carolina/': 'Pest Control & Exterminator in Aiken, SC', // Kim, 18 Dec 2026: lead with the search phrase
  '/pest-control-north-augusta-sc/': 'Pest Control & Exterminator in North Augusta, SC',
  '/pest-control-edgefield-sc/': 'Pest Control & Exterminator in Edgefield, SC', // Deep dive 19 Dec 2026: shown at position 6-7 for "pest control near me" with no clicks
  '/mosquito-control/': 'Mosquito & Tick Control in Aiken, SC, No Fogging',
  '/farm-rodent-control/': 'Rodent Control for Chicken Coops & Barns, Aiken SC',
  // Keystone audit (Dec 2026): titles under 30 characters
  '/k9-detection-video-library/': 'K9 Detection Videos: Bed Bug & Rodent Dogs at Work',
  '/media-and-press/': 'Media & Press: Kim Camera Interviews & Coverage',
};
/** Titles Kim approved word for word (Assignment 004-D, 20 Dec 2026): never trimmed. */
const EXACT_TITLES = new Set(['/k9-rodent-detection-north-augusta-sc/']);
/** Title tag: page title + short brand when it fits in ~65 chars; otherwise trimmed at a natural break. */
export function seoTitle(p: Page): string {
  let t = (TITLE_OVERRIDES[p.path] || p.title).replace(/\s*\|\s*Coastal K9.*$/i, '').trim();
  if (EXACT_TITLES.has(p.path)) return t; // owner-approved wording used as written, even past 60 characters
  if (t.length + BRAND.length <= 60) return t + BRAND;
  if (t.length <= 60) return t;
  const cut = t.slice(0, 60);
  const at = Math.max(cut.lastIndexOf(':'), cut.lastIndexOf(' —'), cut.lastIndexOf(' –'), cut.lastIndexOf(' |'), cut.lastIndexOf(','));
  return (at > 30 ? cut.slice(0, at) : cut.slice(0, cut.lastIndexOf(' '))).replace(/[\s,:;—–-]+$/, '');
}

/** Service page -> pest library entries it covers (internal linking hub-and-spoke). */
const PL = (...slugs: string[]) => slugs.map((x) => `/pest-library/${x}/`);
export const SERVICE_PESTS: Record<string, string[]> = {
  '/bed-bug-control/': PL('bed-bug'),
  '/bed-bug-treatment/': PL('bed-bug'),
  '/rodent-control/': PL('norway-rat', 'roof-rat', 'house-mouse'),
  '/rat-mouse-control/': PL('norway-rat', 'roof-rat', 'house-mouse'),
  '/repairs/': PL('norway-rat', 'roof-rat', 'house-mouse'),
  '/goose-control/': PL('canada-goose'),
  '/hoa-golf-course-goose-management/': PL('canada-goose'),
  '/bird-exclusion/': PL('pigeon', 'european-starling', 'house-sparrow'),
  '/pest-control/': PL('odorous-house-ant', 'carpenter-ant', 'acrobat-ant', 'crazy-ant', 'little-black-ant', 'red-imported-fire-ant', 'german-cockroach', 'american-cockroach', 'yellowjacket', 'paper-wasp', 'lone-star-tick', 'asian-tiger-mosquito', 'cat-flea', 'silverfish', 'eastern-mole'),
  '/spider-control/': PL('black-widow-spider', 'brown-recluse-spider', 'southern-house-spider', 'joro-spider', 'golden-silk-orbweaver', 'yellow-garden-spider', 'fishing-spider'),
  '/cockroach-control/': PL('german-cockroach', 'american-cockroach'),
  '/restaurant-food-service-pest-control/': PL('german-cockroach', 'american-cockroach', 'house-mouse', 'norway-rat', 'house-fly'),
  '/food-processing-manufacturing-pest-control/': PL('norway-rat', 'house-mouse', 'german-cockroach', 'house-fly', 'pigeon', 'house-sparrow'),
  '/warehouse-distribution-pest-control/': PL('norway-rat', 'house-mouse', 'house-sparrow', 'pigeon'),
  '/healthcare-senior-living-pest-control/': PL('bed-bug', 'pharaoh-ant', 'german-cockroach', 'house-mouse'),
  '/hotels-hospitality-pest-control/': PL('bed-bug', 'german-cockroach', 'house-mouse'),
  '/multifamily-property-management-pest-control/': PL('bed-bug', 'german-cockroach', 'pharaoh-ant', 'norway-rat', 'house-mouse'),
  '/schools-student-housing-pest-control/': PL('bed-bug', 'german-cockroach', 'house-mouse', 'yellowjacket'),
  '/commercial-pest-control/': PL('norway-rat', 'house-mouse', 'german-cockroach', 'bed-bug', 'pigeon'),
  '/fire-ant-control/': PL('red-imported-fire-ant'),
  '/farm-rodent-control/': PL('norway-rat', 'roof-rat', 'house-mouse'),
  '/mosquito-control/': PL('asian-tiger-mosquito', 'lone-star-tick', 'blacklegged-tick'),
};

/** Pages kept separate on purpose (distinct intents) — each points to its sibling. */
export const CROSS_LINKS: Record<string, string> = {
  '/about/': 'UCPaWS has rebranded to Coastal K9 and Pest Solutions. <a href="/ucpaws/">Read about the name change</a>.', // Kim, 17-18 Dec 2026: UCPaWS only as "rebranded to"
  '/bed-bug-control/': 'Not sure what to look for? Read <a href="/signs-of-bed-bugs-in-your-south-carolina-home-and-what-to-do-next/">signs of bed bugs in your South Carolina home</a>. We also serve <a href="/pest-control-greenville-sc/">Greenville</a> and <a href="/pest-control-charleston-sc/">Charleston</a>.',
  '/bed-bug-treatment/': 'For every pest we treat locally, see <a href="/pest-control-aiken-south-carolina/">Aiken</a> or <a href="/pest-control-lexington-sc/">Lexington</a>. Bed bug treatment is also available in <a href="/pest-control-greenville-sc/">Greenville</a> and <a href="/pest-control-charleston-sc/">Charleston</a>. Wondering if it is bed bugs? See <a href="/signs-of-bed-bugs-in-your-south-carolina-home-and-what-to-do-next/">the signs to look for</a>.',
  '/rodent-control/': 'In or near Aiken? See everything we offer for <a href="/pest-control-aiken-south-carolina/">pest control in Aiken, SC</a>. We also serve <a href="/pest-control-lexington-sc/">Lexington, SC</a> and nearby towns.', // Assignment 005: this page already shows in Google for Aiken rodent searches
  '/repairs/': 'We do this work in your area: see <a href="/pest-control-aiken-south-carolina/">Aiken pest control and rodent exclusion</a>, or <a href="/pest-control-lexington-sc/">Lexington pest control</a>.',
  '/commercial-pest-control/': 'Local business? See our <a href="/pest-control-aiken-south-carolina/">Aiken</a> and <a href="/pest-control-lexington-sc/">Lexington</a> pest control pages.',
  '/pest-control-lexington-sc/': 'Also serving nearby <a href="/pest-control-gilbert-sc/">Gilbert, SC</a>.',
  '/norway-rat-burrow-mitigation/': 'This is our field guide to Norway rat burrows for homes and local properties. Running a food plant, farm or multi-site operation? See our <a href="/nationwide-k9-rodent-detection/norway-rat-burrow-mitigation/">commercial Norway rat burrow mitigation program</a>.',
  '/nationwide-k9-rodent-detection/norway-rat-burrow-mitigation/': 'This page covers our commercial and nationwide burrow program. For a plain-language guide to spotting and dealing with Norway rat burrows around a home, read our <a href="/norway-rat-burrow-mitigation/">Norway rat burrow field guide</a>.',
};
