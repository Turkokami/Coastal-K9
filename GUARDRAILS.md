# Guardrails — client-attested facts (Keystone v3 "client-attested standard")
Source: live ck9ps.com as published by the client, captured 2026-11-08. Not independently verified.

| Fact | Value | Where it renders |
|---|---|---|
| NAP | Coastal K9 and Pest Solutions, Windsor, SC 29856, 803-226-3155, Kim@ck9ps.com (no street: service-area business, not open to the public, Kim 8 Dec 2026) | header, footer, contact, LocalBusiness schema |
| SC license | SC Pest Control Operator Business License #B0004241, Coastal K9 & Pest Solutions LLC, Department of Pesticide Regulation (Clemson), expires 31 Dec 2027; renews yearly (Kim sent the certificate 12 Dec 2026). Never show the street address on the certificate. Footer license block links to DPR's Licensing page ("Verify a license"). Legal holder as printed: Coastal K9 & Pest Solutions LLC (schema legalName); public name stays Coastal K9 and Pest Solutions. South Carolina only: never imply licensing in other states. Insured: yes, coverage confirmed current by Kim 12 Dec 2026 (`SITE.insured: true`). Woman-owned: yes per Kim (12 Dec 2026), shown as "woman-owned" on homepage trust line, About, contact and schema description; NOT registered/certified, so never claim WBE, WOSB or any woman-owned certification; never show policy numbers. Memberships shown: NWCOA (Kim 7 Dec 2026), UPMTC = Urban Pest Management Technical Committee, upmtc.org, worded "committee member" as on /awards-and-recognition/ (Kim 12 Dec 2026). The license is a business license, not an educational qualification (schema credentialCategory "license"). International deployment, other memberships: not shown until Kim confirms. | proof strip, footer, about, LocalBusiness hasCredential (`SITE.license`) |
| Hours | Mon–Fri 8 AM–7 PM, Sat 10 AM–3 PM, Sun 1–5 PM (matches Google Business Profile, Kim 13 Dec 2026) | footer, contact, inspection form, auto-reply email, schema; edit only SITE.hours / SITE.hoursShort in lib/site.ts |
| Rating | 5.0 on Google (no count: linked listing shows 9; 18 on the closed UCPaWS listing) | header/hero badge only — NOT marked up as AggregateRating |
| Founder | Kimberly Camera — FEMA US&R canine handler, 28+ yrs K9 detection, CPDA/ICRWDA (WDDO unconfirmed; NESDCA off the site until certified, Kim 9 Dec 2026), licensed technician | bylines, about, Person schema |
| Dogs | 18 working detection dogs (Kim confirmed 9 Dec 2026) | proof strip, about |
| Healthcare response | 4-hour response window for medical facilities in Aiken, Richland and Lexington counties (Kim 9 Dec 2026) | /bed-bug-control/ |
| Awards | 2026 NPMA Impact Award for Women in Pest Management (verified on npmapestworld.org); 2026 Heart of the Industry Award, Women in Pest Control (Kim confirmed 9 Dec 2026) | about, awards |
| K9 rodent abatement | OK to say "K9 rodent detection and abatement" (Kim 9 Dec 2026) | /k9-rodent-detection-aiken-sc/, menu |
| Bed bug follow-up | Follow-up verification inspection is included in the treatment price (Kim 9 Dec 2026) | /bed-bug-control/, /bed-bug-treatment/ |
| Nationwide | "more than 15 companies" supported | homepage, nationwide pages |
| Geographic service policy | SUPERSEDED 13 Dec 2026 by the cumulative matrix in "Service territories" below (the 12 Dec "South Carolina only: general pest control" wording is no longer correct). Still applies (updated Kim, 13 Dec 2026 21:12 UTC): all applicable state laws, licensing and regulatory requirements are followed when performing rodent services outside South Carolina; never claim a specific out-of-state license on the site; do not restrict nationwide services to commercial rodent detection only; detection, abatement and exclusion are separate but complementary; no permanent exclusion guarantees or "rodents will never return". | site-wide |
| Geographic wording, K9 terms (Assignment 002-H, Kim 12 Dec 2026) | Standard wording: "Coastal K9 & Pest Solutions provides K9 bed bug inspections and all rodent services (K9 rodent detection and abatement, rat and mouse control, farm and agricultural rodent control, rodent exclusion and repairs, and plumbing smoke testing) nationwide. Anywhere in South Carolina we add bed bug treatment and K9 goose management, and within about 50 miles of our Windsor base, general pest control." (or an accurate variation that follows the cumulative matrix below). K9 bed bug detection, K9 rodent detection and K9 rodent abatement always carry "K9". Rodent exclusion stands on its own: never call it "K9 rodent exclusion" unless that job actually uses dogs, and never imply dogs are required for exclusion. Definitions: K9 detection = trained dogs locate and confirm evidence of target pest activity; K9 rodent abatement = trained dogs track down live rodents and assist in their removal; rodent exclusion = finding and correcting entry points, with removal and inspection so no animals are sealed inside. Never market exclusion as a permanent guarantee. | site-wide |
| Other companies (Kim, 12 Dec 2026) | Never criticize or compare Coastal K9 with other pest control companies ("Just simply say what we do"). Other pest companies hire Coastal K9 as a vendor. Describe only our own process. | site-wide |
| Socials | Coastal K9 business Page (facebook.com/Ck9ps, Kim 29 Nov 2026, was share link 19jsuB4sPb; replaces her personal profile in the footer), Kim's personal Facebook (facebook.com/share/1Dp7K8SPGU, Kim 29 Nov 2026: About page founder bio next to the business Page link, and Person sameAs), instagram coastalk9ps (Kim renamed it 30 Nov 2026; was ucpaws.k9.rodent.detection), LinkedIn kimberly-camera-7bb49b259 | footer, sameAs |
| Tracking | Only accounts Kim owns. Old vendor GTM-NMPGCW4 (CallRail, dead UA, GA4 Kim can't open) removed (Rev 3-B.1). Kim's GA4 G-7YSBX8B2BS (14 Dec 2026) is the default in code; NEXT_PUBLIC_GA4_ID can override. Do not also set NEXT_PUBLIC_GTM_ID with a GA4 tag, or page views count twice. Google signals and ad personalization off. Events: phone_click, text_click, email_click, generate_lead (form success only); no names, phones, emails or messages in event data | components/Analytics.tsx, lib/lead-event.ts |

Excluded from the build on purpose: two images that look AI-generated presented as real scenes
(office reception, truck at house) and one photo of what appears to be a personal ID/document (IMG_0581).

## Service scope (confirmed by Kristofer, 8 Nov 2026)
| Service | In scope? | How the site says it |
|---|---|---|
| Wildlife inspection + exclusion | NO as of 13 Dec 2026 (Kim, final 3-B.5: removed as an advertised service; was yes per Assignment 002, 11 Dec) | /wildlife-removal/ is now the armadillo-only page (humane trapping, removal + exclusion by Kim's own crew, SC-wide; Kim 20:57 UTC). /bite-and-pest-monitoring/ 301s to /bed-bug-control/. Formerly: our team inspects and seals entry points. Name no species and give no pricing (unconfirmed). |
| Bat exclusion | NO as of 13 Dec 2026 (part of general wildlife exclusion, removed by Kim in final 3-B.5; was yes 12 Dec) | One-way exits, then seal. No exclusion May through July (flightless pups, SCDNR guidance). Trapping or hand removal only by a licensed partner. Never call it "bat removal" by us. |
| Wildlife trapping | Through a qualified partner only (Assignment 002, Kim 11 Dec 2026) | Never say or imply Coastal K9 and Pest Solutions traps wildlife. Do not name the partner. /bat-removal/ and the wildlife library entries still redirect (species not confirmed). Rodent (rats/mice) work stays ours. |
| Mosquito & tick treatment | Yes | Seasonal yard/perimeter treatment under IPM |
| Lawn pests — fire ants & moles | Yes | Whole-yard fire ant baiting; moles treated in active tunnels with a carbon monoxide burrow machine (BurrowRX), 3 weekly treatments then a check-back, no grub treatment (Kim, 30 Nov 2026). Do not say "EPA approved". Kim (30 Nov 2026): present as "Mole Specialist" |
| Birds, Canada geese | Yes (Kim, 30 Nov 2026) | Bird exclusion, dog-powered goose hazing |
| Falconry bird abatement | Through a qualified partner only (Assignment 002, Kim 11 Dec 2026) | /falconry-bird-abatement/ restored as a partner page: we do bird inspection and exclusion, the partner flies the birds. No Service schema naming us as provider (`partner: true`). No species lists, pricing, permit claims for us or Georgia. Territory: nationwide (Kim, final 3-B.5, 13 Dec 2026), still delivered by the partner. |
| Termites: control, inspections, treatments, prevention, bonds, warranties, CL-100 / wood infestation reports | **No, never** (Kim, 27 Nov 2026; reconfirmed as a permanent owner rule 13 Dec 2026) | Not offered and not referred. Never advertise or imply termite services anywhere: page copy, navigation, footer, service packages and plans, location pages, SEO titles, meta descriptions, structured data (Service, OfferCatalog, serviceType, knowsAbout), FAQs, internal link text, Google Business Profile services or categories. Allowed: plain statements that we do not do termite work, and educational mentions that do not suggest we provide the service (e.g. carpenter ant vs termite look-alike tables). The old termite library entry redirects to /pest-library/ and stays out of the sitemap. |
| Charleston and Greenville, SC | Yes, scheduled work booked in advance (Kim, 4 Dec 2026: "We do both Charleston and Greenville") | Both cities are in SITE.areaServed. Their pages say the work is scheduled, not same-day (about 2.5 to 3 hours from Windsor). |
| Georgia service | No (Kim, 4 Dec 2026: take GA off the site completely; Kim works for another company in GA) | The 8 GA town pages redirect to /service-areas/. No GA towns in areaServed, menus, service-area lists or titles. Neutral facts that mention Georgia (UGA research, Georgia Avenue in North Augusta, the Masters, licensing differences explained to SC customers) can stay. |

The legacy city/neighborhood pages said the opposite in ~69 places ("we do not offer mosquito programs or lawn work",
"we do not trap … a raccoon"). Those sentences are rewritten at build time from
`content/scope-fixes.json` (applied to body text and FAQ answers before schema is generated).

## Service territories (cumulative) — AUTHORITATIVE (Kim, Revision 3-B.4, 13 Dec 2026)
Territories build on each other; they are not separate or mutually exclusive. Every website change, SEO change, geographic expansion and marketing activity must follow this matrix. Code: `lib/territory.ts` (lists, `ServiceCoverage` block, LocalBusiness `hasOfferCatalog`).

| Service | Nationwide | Anywhere in South Carolina | Local area (about 50 miles of Windsor) |
|---|---|---|---|
| K9 bed bug inspections (incl. vacation rentals, sporting and special events) | Yes | Yes | Yes |
| ALL rodent services (Kim, final 3-B.5, 13 Dec 2026): K9 rodent detection and abatement, conventional rodent control, rat and mouse control, farm and agricultural rodent control, rodent exclusion and repairs, plumbing smoke testing; residential, commercial and industrial | Yes | Yes | Yes |
| Falconry bird abatement (through a qualified partner) | Yes | Yes | Yes |
| Bed bug treatment | No | Yes | Yes |
| K9 goose management | No | Yes | Yes |
| Bird exclusion | No | Yes | Yes |
| Mole control | No | Yes | Yes |
| Humane armadillo trapping, removal and exclusion (own crew; Kim 20:56-21:12 UTC; /wildlife-removal/ URL) | No | Yes | Yes |
| General pest control (incl. ant, cockroach, spider, mosquito and fly control) | No | No | Yes |
| Bite and pest monitoring (as an advertised service) | Never | Never | Never |
| Other wildlife removal and exclusion (incl. bats); armadillos are the only exception | Never | Never | Never |
| Termite services | Never | Never | Never |

- Local area = within about 50 miles of Windsor, SC: Aiken, North Augusta, Graniteville, Columbia, Lexington (Kim, 13 Dec 2026), plus the CSRA/Midlands towns that have pages on the site. Charleston and Greenville are South Carolina tier (no general pest control there).
- Boundary basis (Rev 3-B.5): straight-line distance from Windsor town centre; every town page except Charleston (~104 mi) and Greenville (~107 mi) is inside 50 miles (Irmo ~46, Columbia ~45, Orangeburg ~38). Kim confirmed 13 Dec 2026 (21:12 UTC): Orangeburg and Irmo are in the local area. The ~60-mile same-week wording never widens the general pest area.
- Final 3-B.5 (Kim, 13 Dec 2026, 20:29 UTC): do not restrict conventional rodent work to local markets. Service names: "Plumbing Smoke Testing" (URL /rodent-smoke-testing/ kept) and "K9 Bed Bug Inspections for Vacation Rentals, Sporting and Special Events" (URL /tournament-week-rental-bed-bug-inspection/ kept). Services not in this matrix (moles, birds, flies, wildlife inspection/exclusion, bite monitoring, falconry partner) keep their current wording until Kim assigns a territory.
- Final owner decisions (Kim, 13 Dec 2026, 20:49 UTC): falconry nationwide (partner delivers), bird exclusion and moles SC-wide, flies local. Bite and pest monitoring and general wildlife removal/exclusion are removed as advertised services; retain rodent exclusion, rodent repairs and bird exclusion. Bats were part of wildlife exclusion and are no longer advertised. Educational wildlife/bat content can stay if it offers no service.
- Statewide pages name Charleston, Greenville, Myrtle Beach, Hilton Head Island, Columbia, Lexington, Aiken, North Augusta, Graniteville, Wagener and Williston as examples; the services cover all of South Carolina.
- Structured data: name places only. Never publish coordinates, a map point or a GeoCircle centre for the business (privacy, Rev 3-B.5).
- South Carolina pages must not leave out nationwide services because they are "national". Local pages must not leave out specialty services because they are "pest control" pages.
- Never label a South Carolina service (bed bug treatment, goose management) or a local service as nationwide.
- Homepage "same-week service within about 60 miles" stays (Kim, 13 Dec 2026); it is a scheduling promise, not the general pest boundary.

## Wording rules carried from Phase 2 (Kim, 11 Dec 2026; published state depends on the 16 Dec audit PR)
- Never claim a property is clear of rodents: say remove, follow up, and what the inspection found on that day.
- Detection dogs indicate "rodent activity" (old and new odor), not "live activity"; abatement dogs work live animals.
- Rodenticide is a last resort: non-toxic pre-bait, trapping and exclusion first. Exclusion where needed, not on every job.
- Gregg Park is not mentioned anywhere; its old address redirects to /pest-control-graniteville-sc/.
