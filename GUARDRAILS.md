# Guardrails — client-attested facts (Keystone v3 "client-attested standard")
Source: live ck9ps.com as published by the client, captured 2026-11-08. Not independently verified.

| Fact | Value | Where it renders |
|---|---|---|
| NAP | Coastal K9 and Pest Solutions, Windsor, SC 29856, 803-226-3155, Kim@ck9ps.com (no street: service-area business, not open to the public, Kim 8 Dec 2026) | header, footer, contact, LocalBusiness schema |
| SC license | SC Pest Control Operator Business License #B0004241, Coastal K9 & Pest Solutions LLC, Department of Pesticide Regulation (Clemson), expires 31 Dec 2027; renews yearly (Kim sent the certificate 12 Dec 2026). Never show the street address on the certificate. Footer license block links to DPR's Licensing page ("Verify a license"). Legal holder as printed: Coastal K9 & Pest Solutions LLC (schema legalName); public name stays Coastal K9 and Pest Solutions. South Carolina only: never imply licensing in other states. Insured: yes, coverage confirmed current by Kim 12 Dec 2026 (`SITE.insured: true`). Woman-owned: yes per Kim (12 Dec 2026), shown as "woman-owned" on homepage trust line, About, contact and schema description; NOT registered/certified, so never claim WBE, WOSB or any woman-owned certification; never show policy numbers. Memberships shown: NWCOA (Kim 7 Dec 2026), UPMTC = Urban Pest Management Technical Committee, upmtc.org, worded "committee member" as on /awards-and-recognition/ (Kim 12 Dec 2026). The license is a business license, not an educational qualification (schema credentialCategory "license"). International deployment, other memberships: not shown until Kim confirms. | proof strip, footer, about, LocalBusiness hasCredential (`SITE.license`) |
| Hours | Mon–Fri 8–6, Sat 8–4, Sun closed | footer, contact, schema |
| Rating | 5.0 on Google (no count: linked listing shows 9; 18 on the closed UCPaWS listing) | header/hero badge only — NOT marked up as AggregateRating |
| Founder | Kimberly Camera — FEMA US&R canine handler, 28+ yrs K9 detection, CPDA/ICRWDA (WDDO unconfirmed; NESDCA off the site until certified, Kim 9 Dec 2026), licensed technician | bylines, about, Person schema |
| Dogs | 18 working detection dogs (Kim confirmed 9 Dec 2026) | proof strip, about |
| Healthcare response | 4-hour response window for medical facilities in Aiken, Richland and Lexington counties (Kim 9 Dec 2026) | /bed-bug-control/ |
| Awards | 2026 NPMA Impact Award for Women in Pest Management (verified on npmapestworld.org); 2026 Heart of the Industry Award, Women in Pest Control (Kim confirmed 9 Dec 2026) | about, awards |
| K9 rodent abatement | OK to say "K9 rodent detection and abatement" (Kim 9 Dec 2026) | /k9-rodent-detection-aiken-sc/, menu |
| Bed bug follow-up | Follow-up verification inspection is included in the treatment price (Kim 9 Dec 2026) | /bed-bug-control/, /bed-bug-treatment/ |
| Nationwide | "more than 15 companies" supported | homepage, nationwide pages |
| Geographic service policy (Kim, owner-approved, 12 Dec 2026) | Nationwide: K9 bed bug detection, K9 rodent detection, K9 rodent abatement, rodent exclusion. South Carolina only: residential and commercial general pest control, bed bug treatment, K9 goose management. Never imply pesticide licensing outside SC (pesticide work elsewhere is done by a company licensed in that state). Do not restrict nationwide services to commercial rodent detection only. Detection, abatement and exclusion are separate but complementary. No permanent exclusion guarantees or "rodents will never return". | homepage, footer, contact, services, nationwide, rodent, bed bug, commercial, media, About, schema |
| Socials | Coastal K9 business Page (facebook.com/Ck9ps, Kim 29 Nov 2026, was share link 19jsuB4sPb; replaces her personal profile in the footer), Kim's personal Facebook (facebook.com/share/1Dp7K8SPGU, Kim 29 Nov 2026: About page founder bio next to the business Page link, and Person sameAs), instagram coastalk9ps (Kim renamed it 30 Nov 2026; was ucpaws.k9.rodent.detection), LinkedIn kimberly-camera-7bb49b259 | footer, sameAs |
| GTM | GTM-NMPGCW4 (from live site) | components/Analytics.tsx |

Excluded from the build on purpose: two images that look AI-generated presented as real scenes
(office reception, truck at house) and one photo of what appears to be a personal ID/document (IMG_0581).

## Service scope (confirmed by Kristofer, 8 Nov 2026)
| Service | In scope? | How the site says it |
|---|---|---|
| Wildlife inspection + exclusion | Yes, by Coastal K9 and Pest Solutions (Assignment 002, Kim 11 Dec 2026) | /wildlife-removal/ page. Our team inspects and seals entry points. Name no species and give no pricing (unconfirmed). |
| Bat exclusion | Yes, by Coastal K9 and Pest Solutions (Kim, 12 Dec 2026) | One-way exits, then seal. No exclusion May through July (flightless pups, SCDNR guidance). Trapping or hand removal only by a licensed partner. Never call it "bat removal" by us. |
| Wildlife trapping | Through a qualified partner only (Assignment 002, Kim 11 Dec 2026) | Never say or imply Coastal K9 and Pest Solutions traps wildlife. Do not name the partner. /bat-removal/ and the wildlife library entries still redirect (species not confirmed). Rodent (rats/mice) work stays ours. |
| Mosquito & tick treatment | Yes | Seasonal yard/perimeter treatment under IPM |
| Lawn pests — fire ants & moles | Yes | Whole-yard fire ant baiting; moles treated in active tunnels with a carbon monoxide burrow machine (BurrowRX), 3 weekly treatments then a check-back, no grub treatment (Kim, 30 Nov 2026). Do not say "EPA approved". Kim (30 Nov 2026): present as "Mole Specialist" |
| Birds, Canada geese | Yes (Kim, 30 Nov 2026) | Bird exclusion, dog-powered goose hazing |
| Falconry bird abatement | Through a qualified partner only (Assignment 002, Kim 11 Dec 2026) | /falconry-bird-abatement/ restored as a partner page: we do bird inspection and exclusion, the partner flies the birds. No Service schema naming us as provider (`partner: true`). No species lists, pricing, permit claims for us, Georgia or nationwide. |
| Termites (treatment, bonds, CL-100 / wood infestation reports) | No (Kim, 27 Nov 2026) | Not offered and not referred. Termites are not mentioned on service, city or FAQ pages; the termite library entry redirects to /pest-library/ |
| Charleston and Greenville, SC | Yes, scheduled work booked in advance (Kim, 4 Dec 2026: "We do both Charleston and Greenville") | Both cities are in SITE.areaServed. Their pages say the work is scheduled, not same-day (about 2.5 to 3 hours from Windsor). |
| Georgia service | No (Kim, 4 Dec 2026: take GA off the site completely; Kim works for another company in GA) | The 8 GA town pages redirect to /service-areas/. No GA towns in areaServed, menus, service-area lists or titles. Neutral facts that mention Georgia (UGA research, Georgia Avenue in North Augusta, the Masters, licensing differences explained to SC customers) can stay. |

The legacy city/neighborhood pages said the opposite in ~69 places ("we do not offer mosquito programs or lawn work",
"we do not trap … a raccoon"). Those sentences are rewritten at build time from
`content/scope-fixes.json` (applied to body text and FAQ answers before schema is generated).
