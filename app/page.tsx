import type { Metadata } from 'next';
import Link from 'next/link';
import { getPage, imgTag } from '@/lib/content';
import { SITE } from '@/lib/site';
import { pageGraph } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import InspectionForm from '@/components/InspectionForm';
import CredentialLogos from '@/components/CredentialLogos';

const home = getPage('/')!;

export const metadata: Metadata = {
  // Kept under ~60 characters so Google shows it whole (deep dive, 8 Dec 2026). The brand is spelled out on the page and in schema.
  title: { absolute: 'Pest Control Aiken SC: Bed Bugs & Rodents | Coastal K9' },
  description: "Aiken, SC bed bug and rodent specialists: K9 bed bug inspections and rodent removal for homes and farms. SC Pest Control License B0004241.",
  alternates: { canonical: '/' },
  openGraph: { url: '/', images: [{ url: '/brand/og-default.jpg' }] },
};

// Kim (Dec 2026): the homepage was too busy. It now runs headline + call, services, proof, service area, form.
// Sections that used to live here (farm steps, detection-before-treatment, nationwide, offshore, blog) have full pages of their own.
const DIVISIONS: { href: string; img: string; video?: string; poster?: string; title: string; text: string }[] = [
  { href: '/bed-bug-control/', img: 'dog-insp-bb', video: '/video/banner-desktop.mp4', poster: '/video/banner-poster.webp', title: 'K9 Bed Bug Detection', text: 'Certified dogs find live bugs and viable eggs room by room. Discreet, documented and fast.' },
  { href: '/rodent-control/', img: 'img-4512', title: 'Rodent Removal & Exclusion', text: 'We remove rats and mice, seal the gaps they use to get in, and check that it held.' },
  { href: '/farm-rodent-control/', img: 'kim-rats-4', title: 'Chicken Coops, Barns & Hobby Farms', text: 'Rodent extermination around coops, feed rooms and hay lofts, without spreading poison where your animals live.' },
  { href: '/home-pest-plan/', img: 'img-8828', title: 'General Pest Control: Four Season Home Protection Plans', text: 'Quarterly home pest control for ants, roaches, spiders and other common household pests, with free callbacks. Choose the Four Season Home Protection Plan or the Four Season Home Advantage Protection Plan.' },
];

// Checklist (Kim, 12 Dec 2026): General Pest Control chip first so the homepage links /pest-control/.
// ChatGPT audit (Dec 2026): the "More services" chips split into homes and businesses, same links, no extra sections.
const MORE_HOME = [
  { href: '/pest-control/', label: 'General Pest Control' }, { href: '/bed-bug-treatment/', label: 'Bed Bug Treatment' }, { href: '/tournament-week-rental-bed-bug-inspection/', label: 'Vacation Rental & Event Inspections' }, { href: '/rat-mouse-control/', label: 'Mouse Removal & Cleanup' }, { href: '/mosquito-control/', label: 'Mosquito Control' },
  { href: '/mole-control/', label: 'Mole Control (Aiken & Lexington Co., N. Augusta)' }, { href: '/fire-ant-control/', label: 'Fire Ant Control' }, { href: '/cockroach-control/', label: 'Cockroach Control' }, { href: '/fly-control/', label: 'Fly Control' }, { href: '/wildlife-removal/', label: 'Armadillo Removal (Aiken & Lexington Co.)' }, { href: '/bat-removal/', label: 'Bat Removal (Aiken & Lexington Co.)' },
];
const MORE_BIZ = [
  { href: '/commercial-pest-control/', label: 'Commercial Pest Control' }, { href: '/nationwide-k9-rodent-detection/', label: 'Nationwide Services' },
  { href: '/goose-control/', label: 'Goose Management (Aiken, Lexington, Richland Co. & N. Augusta)' }, { href: '/bird-exclusion/', label: 'Bird Exclusion' }, { href: '/offshore-oil-rig-bed-bug-inspections/', label: 'Offshore Oil Rig Inspections' },
];

const AREAS: [string, string][] = [
  ['Aiken', '/pest-control-aiken-south-carolina/'], ['North Augusta', '/pest-control-north-augusta-sc/'], ['Graniteville', '/pest-control-graniteville-sc/'],
  ['Windsor', '/pest-control-windsor-sc/'], ['Beech Island', '/pest-control-beech-island-sc/'], ['Edgefield', '/pest-control-edgefield-sc/'],
  ['Lexington', '/pest-control-lexington-sc/'], ['Columbia', '/columbia-sc-pest-control/'],
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-in noimg">
          <div>
            {/* Kim (7 Dec 2026): title block from her suggested layout, brand written in full. */}
            <p className="hero-brand">Coastal K9 <span className="hero-brand-2">and Pest Solutions</span></p>
            <h1 className="hero-h1">Pest Control, Bed Bug &amp; Rodent Specialists in Aiken, SC</h1>
            <p className="hero-tag">A unique pest company that goes beyond pest control using K9 technology. Detection first, every time.</p>
            <p className="hero-what">Full-service residential and commercial pest control, certified K9 bed bug inspections, rodent removal and Canada goose management.</p>
            <p className="hero-trust">Locally owned, woman-owned, licensed{SITE.insured ? ' and insured' : ''} (South Carolina Pest Control Business License No. {SITE.license.number}). Professional integrated pest management in Aiken and the CSRA (within about 50 miles of Windsor), bed bug treatment and bird exclusion across South Carolina, K9 goose management in Aiken, Lexington and Richland counties and North Augusta, bat and armadillo removal in Aiken and Lexington counties, mole control in Aiken and Lexington counties and North Augusta, and K9 bed bug inspections and all rodent services nationwide.</p>
            <div className="hero-ctas">
              <a className="btn btn-primary btn-lg" href={SITE.phoneHref}>Call or Text {SITE.phone}</a>
              <a className="btn btn-outline-light btn-lg" href="#inspection">Request an Inspection</a>
            </div>
            <p className="hero-farm hero-farm-after">We specialize in exterminating rodents from chicken coops, barns and hobby farms.</p>
            <p className="hero-what hero-aiken">Aiken is a strong family and animal community. People come to stay with their horses and pets for weeks or months at a time, international polo teams train and compete here, and the area is full of hobby farms, cattle ranches and a very active sports community. We plan our pest control around that life.</p>
          </div>
        </div>
      </section>

      {/* Kim (Dec 2026): the facility video (also on About) sits right under the hero. */}
      <section className="home-top-video" aria-label="Our facility">
        <video src="/video/premier-k9-pest-program.mp4" poster="/video/premier-k9-pest-program.webp" controls playsInline preload="none" aria-label="The Coastal K9 and Pest Solutions Premier K9 Pest Program: our 12-acre facility in Windsor, SC" />
      </section>

      <section className="section" aria-labelledby="h-div">
        <div className="wrap">
          <div className="section-head">
            <span className="kicker">What we do</span>
            <h2 id="h-div">Pest control, bed bug and rodent services for homes, farms and businesses</h2>
            <p>General pest control for homes and businesses, with a certified K9 detection team for bed bugs and rodents that confirms what is there and where, before anyone treats.</p>
          </div>
          <div className="cards cards-2">
            {DIVISIONS.map((d) => d.video ? (
              // Kim (Dec 2026): the original hotel-room dog search video replaces the photo on this card. The video sits outside the link so its play controls work.
              <div key={d.href} className="card card-video">
                <video src={d.video} poster={d.poster} controls playsInline preload="none" aria-label="Coastal K9 and Pest Solutions detection dog searching a hotel room for bed bugs" />
                <Link href={d.href} className="card-b">
                  <h3>{d.title}</h3>
                  <p>{d.text}</p>
                  <span className="card-more">View service →</span>
                </Link>
              </div>
            ) : (
              <Link key={d.href} href={d.href} className="card">
                <span dangerouslySetInnerHTML={{ __html: imgTag(d.img, '', { sizes: '(max-width: 700px) 100vw, 560px' }) }} />
                <div className="card-b">
                  <h3>{d.title}</h3>
                  <p>{d.text}</p>
                  <span className="card-more">View service →</span>
                </div>
              </Link>
            ))}
          </div>
          <div className="more-split">
            <div>
              <h3>More services for homes</h3>
              <ul className="chips">{MORE_HOME.map((m) => <li key={m.href}><Link href={m.href}>{m.label}</Link></li>)}</ul>
            </div>
            <div>
              <h3>For businesses &amp; specialty services</h3>
              <ul className="chips">{MORE_BIZ.map((m) => <li key={m.href}><Link href={m.href}>{m.label}</Link></li>)}<li><Link href="/services/">All services →</Link></li></ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="h-kim">
        <div className="wrap split">
          <div className="k-founder home-founder" dangerouslySetInnerHTML={{ __html: imgTag('founder-portrait', 'Kim Camera, founder of Coastal K9 and Pest Solutions, with a Jack Russell terrier', { sizes: '(max-width: 860px) 80vw, 360px' }) }} />
          <div>
            <span className="kicker">Our founder</span>
            <h2 id="h-kim">Meet Kim Camera, Founder of Coastal K9 and Pest Solutions</h2>
            <p>Kim Camera is a retired FEMA K9 handler who served with Tennessee Task Force 1, with 28+ years handling working dogs. Her dream was a pest control company that could stop large rodent infestations quickly, without relying on rodenticide. When bait is truly needed, we use it in a targeted way and on a much smaller scale.</p>
            <p>Winner of the 2026 NPMA Impact Award for Women in Pest Management and the 2026 Heart of the Industry Award from Women in Pest Control.</p>
            <div className="hero-ctas"><a className="btn btn-teal" href={SITE.readReviewsUrl} target="_blank" rel="noopener">Read Our Reviews</a><Link className="btn btn-light" href="/about/">About us</Link></div>
          </div>
        </div>
      </section>

      <CredentialLogos onHome />

      <section className="section" aria-labelledby="h-area">
        <div className="wrap">
          <div className="section-head">
            <span className="kicker">Service area</span>
            <h2 id="h-area">Serving Aiken, the CSRA &amp; the SC Midlands</h2>
            <p>Same-week K9 inspections and rodent service within about 60 miles of our Windsor base, plus scheduled service across South Carolina, including Greenville and Charleston. General pest control for homes and businesses is offered within about 50 miles of Windsor, including Aiken, North Augusta, Graniteville, Columbia and Lexington. Bed bug treatment and bird exclusion are offered across South Carolina. K9 goose management is offered in Aiken, Lexington and Richland counties and North Augusta only. Bat and armadillo removal and exclusion are offered in Aiken County and Lexington County only, and mole control in Aiken County, Lexington County and North Augusta only. Nationwide, we provide <Link href="/bed-bug-control/">K9 bed bug inspections</Link> and <Link href="/nationwide-k9-rodent-detection/">all of our rodent services</Link>: K9 rodent detection and abatement, rat and mouse control, farm and agricultural rodent control, rodent exclusion and repairs, and plumbing smoke testing.</p>
          </div>
          <ul className="chips">
            {AREAS.map(([n, h]) => <li key={n}><Link href={h}>{n}</Link></li>)}
            <li><Link href="/service-areas/">All service areas →</Link></li>
          </ul>
        </div>
      </section>

      <section className="section soft" aria-label="Request an inspection">
        <div className="wrap home-form">
          <InspectionForm anchor />
        </div>
      </section>

      <JsonLd data={pageGraph({ ...home, title: 'Coastal K9 and Pest Solutions', heroImage: 'facility-aerial' }, [{ label: 'Home', href: '/' }])} />
    </>
  );
}
