# Pages taken off the site on 30 Nov 2026

Kim asked to remove wildlife removal (not licensed for it right now) and falconry,
and to keep the pages so they can come back later. Nothing in this folder is built
or published.

Saved here, exactly as they were live:
- /bat-removal/ (Bat Removal & Exclusion service page)
- /falconry-bird-abatement/ (Falconry Bird Abatement service page)
- Pest library: /pest-library/bat/, /pest-library/raccoon/, /pest-library/eastern-gray-squirrel/,
  /pest-library/virginia-opossum/, /pest-library/nine-banded-armadillo/

Each `.json` file holds the page record from content/pages.json (`page`) and its
meta description override (`description_override`). The `.rewrite.html` files are the
pest library source files that lived in content/rewrites/pest-library/.

Commit `b2755ac` (git history) is the last version of the whole site that still
had these pages and the wildlife/falconry wording on town, bird and service pages.

## To bring a page back
1. Add the `page` object back into content/pages.json (and the description override
   into content/description-overrides.json, the rewrite file back into content/rewrites/pest-library/).
2. Delete its redirect in next.config.mjs.
3. Re-add its menu link in lib/site.ts (and the homepage list in app/page.tsx), and the
   wildlife group in PEST_GROUPS / SERVICE_PESTS in lib/content.ts if needed.
4. Update the scope table in GUARDRAILS.md. Only do this once Kim confirms the license.

## 11 Dec 2026 (Assignment 002)
/falconry-bird-abatement/ is live again, rewritten from scratch as a partner service (the archived version claimed our own federal permit, species lists, Georgia and nationwide work, and pricing, so it was not restored as-is). A new /wildlife-removal/ page covers wildlife inspection and exclusion by us, with trapping through a qualified partner. /bat-removal/ and the wildlife pest library entries stay archived.

## 17 Dec 2026 (Assignment 004-A)
/bat-removal/ is live again, rewritten from scratch (the archived copy served "Aiken, Augusta and the Midlands" and claimed no-return sealing). Now: our own team, Aiken County and Lexington County only, SCDNR maternity-season timing. /pest-library/bat/ redirects to it. The archived bat library entry stays archived.
