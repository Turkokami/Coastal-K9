# Georgia pages taken off the site on 4 Dec 2026

Kim asked to take Georgia off the site completely (Kim works for another company in GA).
Nothing in this folder is built or published.

Saved here, exactly as they were live:
- /pest-control-augusta-ga/, /pest-control-evans-ga/, /pest-control-grovetown-ga/, /pest-control-harlem-ga/,
  /pest-control-hephzibah-ga/, /pest-control-martinez-ga/, /pest-control-thomson-ga/, /pest-control-waynesboro-ga/

Each `<slug>.json` holds the page record from content/pages.json (`page`) and its meta description
override (`description_override`). `new-pages__*` are the generated sources that lived in content/new-pages/,
and `tools__ga_pages.py` is the script that generated them.

Also removed in the same change: GA towns from SITE.areaServed and the Service Areas menu (lib/site.ts),
the homepage town list (app/page.tsx), the "Georgia communities" block on /service-areas/, "SC & GA" titles,
and Augusta/Evans/Martinez/Grovetown from "areas we serve" lists on service and commercial pages.
Commit `a40d0fa` (git history) is the last version of the whole site that still had them.

All 8 URLs 308 to /service-areas/ (next.config.mjs). Only bring them back if Kim says so.
