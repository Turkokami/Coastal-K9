// Lead helpers shared by the form, the text links and the inquiry route (independent deep dive, Dec 2026).
// Safe to import from client and server code: no Node or browser APIs at module level.
import { SITE } from '@/lib/site';

// Every service with its own page is listed (independent deep dive, Dec 2026). The page's own service is preselected.
// The inquiry route only repeats a service back to a customer if it is on this list (fix-first review, Dec 2026).
export const SERVICES = ['Bed Bug Detection', 'Bed Bug Treatment', 'Vacation Rental & Event Bed Bug Inspection', 'Rodent Removal & Exclusion', 'Rodent Detection', 'Chicken Coop / Barn Rodents', 'Mouse Removal & Cleanup', 'Plumbing Smoke Testing', 'Four Season Home Protection Plan', 'Four Season Home Advantage Protection Plan', 'General Pest Control', 'Fire Ant Control', 'Mole Control', 'Bat Removal & Exclusion (Aiken & Lexington Co.)', 'Mosquito & Tick Control', 'Spider Control', 'Cockroach Control', 'Ant Control', 'Fly Control', 'Goose Management', 'Bird Exclusion', 'Falconry Bird Abatement (Partner)', 'Armadillo Removal & Exclusion (Aiken & Lexington Co.)', 'Nationwide Rodent Program', 'Pest Company Partnership', 'Multiple Services'];

/** What a page is about, for the form's preselected service and the prefilled text message. First match wins. */
const TOPICS: { re: RegExp; service: string; sms: string }[] = [
  { re: /tournament-week|masters/, service: 'Vacation Rental & Event Bed Bug Inspection', sms: 'vacation rental or event bed bug inspection' },
  { re: /bed-?bug|bite-and-pest|hotel|offshore/, service: 'Bed Bug Detection', sms: 'bed bug' },
  { re: /farm-rodent|chicken|coop|(^|[/-])barns?([/-]|$)/, service: 'Chicken Coop / Barn Rodents', sms: 'chicken coop and barn rodent' },
  { re: /smoke-testing/, service: 'Plumbing Smoke Testing', sms: 'plumbing smoke testing' },
  { re: /nationwide|independent-canine/, service: 'Nationwide Rodent Program', sms: 'nationwide rodent program' },
  { re: /rodent|(^|[/-])rats?([/-]|$)|mouse|mice|repairs/, service: 'Rodent Removal & Exclusion', sms: 'rodent' },
  { re: /home-pest-plan/, service: 'Four Season Home Protection Plan', sms: 'Four Season Home Protection Plans' },
  { re: /fire-ant/, service: 'Fire Ant Control', sms: 'fire ant' },
  { re: /mole/, service: 'Mole Control', sms: 'mole' },
  { re: /mosquito|(^|[/-])ticks?([/-]|$)/, service: 'Mosquito & Tick Control', sms: 'mosquito and tick' },
  { re: /spider/, service: 'Spider Control', sms: 'spider' },
  { re: /cockroach|roach/, service: 'Cockroach Control', sms: 'cockroach' },
  { re: /fly-control/, service: 'Fly Control', sms: 'fly' },
  { re: /goose/, service: 'Goose Management', sms: 'goose' },
  { re: /falconry/, service: 'Falconry Bird Abatement (Partner)', sms: 'falconry bird abatement' },
  { re: /bat-removal/, service: 'Bat Removal & Exclusion (Aiken & Lexington Co.)', sms: 'bat removal' },
  { re: /wildlife|armadillo/, service: 'Armadillo Removal & Exclusion (Aiken & Lexington Co.)', sms: 'armadillo' },
  { re: /bird/, service: 'Bird Exclusion', sms: 'bird' },
];

export function topicFor(path: string): { service: string; sms: string } | null {
  const p = path.toLowerCase();
  if (p.startsWith('/pest-library/')) return null; // library pages cover many pests; let the visitor choose
  return TOPICS.find((t) => t.re.test(p)) ?? null;
}

/** sms: link with a message already filled in. "?&body=" opens with the text on both iPhone and Android. */
export function smsHref(body: string) {
  return `${SITE.smsHref}?&body=${encodeURIComponent(body)}`;
}

export function smsBodyFor(path: string) {
  const t = topicFor(path);
  return t
    ? `Hi Coastal K9 and Pest Solutions, I'm texting from your ${t.sms} page. Here's a photo of what I'm seeing:`
    : `Hi Coastal K9 and Pest Solutions, I found you on your website. Here's a photo of what I'm seeing:`;
}

export const SOURCE_KEY = 'ck9_src';
export const CLICK_IDS = ['gclid', 'gbraid', 'wbraid', 'fbclid', 'msclkid'] as const;
export const UTMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'] as const;

export type LeadSource = { landing?: string; referrer?: string; firstSeen?: string } & Partial<Record<(typeof CLICK_IDS)[number] | (typeof UTMS)[number], string>>;

/** Plain-English channel for the lead email, from what the browser recorded on the visitor's first page. */
export function channelOf(s: LeadSource): string {
  if (s.gclid || s.gbraid || s.wbraid) return 'Google Ads';
  if (s.msclkid) return 'Microsoft (Bing) Ads';
  if (s.utm_source) return `Campaign link: ${[s.utm_source, s.utm_medium, s.utm_campaign].filter(Boolean).join(' / ')}`;
  if (s.fbclid) return 'Facebook or Instagram link';
  const r = (s.referrer || '').toLowerCase();
  if (!r) return s.landing ? 'Direct (typed the address, a bookmark, or a link in an app or text)' : 'Unknown (browser did not record it)';
  if (/google\./.test(r)) return 'Google (search or Maps)';
  if (/bing\.|duckduckgo|yahoo\./.test(r)) return 'Bing, DuckDuckGo or Yahoo search';
  if (/facebook\.|fb\.|instagram\.|threads\./.test(r)) return 'Facebook or Instagram';
  if (/chatgpt|openai|perplexity|claude\.ai|gemini|copilot/.test(r)) return 'AI assistant (ChatGPT, Perplexity and similar)';
  if (/nextdoor/.test(r)) return 'Nextdoor';
  if (/bbb\.org/.test(r)) return 'BBB';
  if (/yelp\.|angi\.|homeadvisor|thumbtack/.test(r)) return 'Directory (Yelp, Angi and similar)';
  if (/linkedin/.test(r)) return 'LinkedIn';
  return `Another website: ${r.replace(/^https?:\/\//, '').split('/')[0]}`;
}
