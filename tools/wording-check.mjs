// Stops the build if wording Kim already had removed comes back (26 Dec 2026).
import { readFileSync } from 'node:fs';
const RULES = [
  [/\bno expiry\b/i, 'exclusion never lasts forever'],
  [/\byear four\b/i, 'exclusion never lasts forever'],
  [/\bcomes? back clear\b/i, 'say "no indication at the time of inspection"'],
  [/24[- ]hour (emergency|hotline|phone)/i, 'phones are answered until midnight'],
  [/Aiken County part of [^.]{0,30}North Augusta[^.]{0,60}\bmoles?\b|\bmoles?\b[^.]{0,60}Aiken County part of [^.]{0,30}North Augusta/i, 'moles cover all of North Augusta'],
  [/\$100,000|combined single limit|\bdeductible\b/i, 'no insurance limits on the site'],
  [/\$\s?\d[\d,]*(\.\d+)?\s*(\/|per |a |an )\s*(mo\b|month|quarter|visit|unit|apartment|room|service)/i, 'no prices on the site'],
];
let bad = 0;
for (const p of JSON.parse(readFileSync(new URL('../content/pages.json', import.meta.url), 'utf8'))) {
  if (p.kind === 'redirect') continue;
  const text = JSON.stringify(p).replace(/<[^>]+>/g, ' ');
  for (const [re, why] of RULES) {
    const m = re.exec(text);
    if (m) { bad++; console.error(`[wording] ${p.path}: "${m[0]}" (${why})`); }
  }
}
if (bad) process.exit(1);
console.log('[wording] ok');
