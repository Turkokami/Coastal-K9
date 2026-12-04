import type { Metadata } from 'next';
import Link from 'next/link';
import { getPage, imgTag } from '@/lib/content';
import { SITE } from '@/lib/site';
import { pageGraph } from '@/lib/schema';
import JsonLd from '@/components/JsonLd';
import InspectionForm from '@/components/InspectionForm';
import BannerVideo from '@/components/BannerVideo';
import CredentialLogos from '@/components/CredentialLogos';

const home = getPage('/')!;

export const metadata: Metadata = {
  title: { absolute: 'Bed Bug & Rodent Specialists | Aiken SC Exterminator' },
  description: "Aiken bed bug and rodent specialists. We exterminate rodents in homes, chicken coops, barns and hobby farms, plus K9 bed bug inspection.",
  alternates: { canonical: '/' },
  openGraph: { url: '/', images: [{ url: '/brand/og-default.jpg' }] },
};

// Kim (Dec 2026): the homepage was too busy. It now runs headline + call, services, proof, service area, form.
// Sections that used to live here (farm steps, detection-before-treatment, nationwide, offshore, blog) have full pages of their own.
const DIVISIONS = [
  { href: '/bed-bug-control/', img: 'dog-insp-bb', title: 'K9 Bed Bug Detection', text: 'Certified dogs find live bugs and viable eggs room by room. Discreet, documented and fast.' },
  { href: '/rodent-control/', img: 'img-4512', title: 'Rodent Removal & Exclusion', text: 'We clear rats and mice, seal the gaps they use to get in, and check that it held.' },
  { href: '/farm-rodent-control/', img: 'kim-rats-4', title: 'Chicken Coops, Barns & Hobby Farms', text: 'Rodent extermination around coops, feed rooms and hay lofts, without spreading poison where your animals live.' },
  { href: '/home-pest-plan/', img: 'insp5', title: 'Four Seasons Home Plan', text: 'Year-round general pest control for 30+ common household pests, four visits a year. Priced by yard size.' },
];

const MORE = [
  { href: '/commercial-pest-control/', label: 'Commercial Programs' }, { href: '/bed-bug-treatment/', label: 'Bed Bug Treatment' }, { href: '/rat-mouse-control/', label: 'Mouse Removal & Cleanup' },
  { href: '/mosquito-control/', label: 'Mosquito Control' }, { href: '/mole-control/', label: 'Mole Control' }, { href: '/fire-ant-control/', label: 'Ant Control' },
  { href: '/cockroach-control/', label: 'Cockroach Control' }, { href: '/goose-control/', label: 'Canada Goose Management' }, { href: '/bird-exclusion/', label: 'Bird Exclusion' },
  { href: '/nationwide-k9-rodent-detection/', label: 'Nationwide Rodent Detection' }, { href: '/offshore-oil-rig-bed-bug-inspections/', label: 'Offshore Oil Rig Inspections' },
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
            <h1 className="eyebrow">Bed Bug &amp; Rodent Specialists in Aiken, SC</h1>
            <p className="hero-brand">Coastal K9 <span className="h1-sub h1-spaced">Pest Solutions</span></p>
            <p className="hero-tag">Beyond Traditional Pest Control.</p>
            <p className="hero-what">K9 bed bug detection, rodent removal and pest control for homes, farms and businesses in Aiken and across South Carolina.</p>
            <ul className="hero-services">
              <li><Link href="/bed-bug-control/">Bed bugs: K9 detection and treatment</Link></li>
              <li><Link href="/rodent-control/">Rats and mice: removal and exclusion</Link></li>
              <li><Link href="/home-pest-plan/">General pest control and the Four Seasons Home Plan</Link></li>
              <li><Link href="/commercial-pest-control/">Commercial programs for hotels, food and multifamily</Link></li>
            </ul>
            <p className="hero-farm">We specialize in exterminating rodents from chicken coops, barns and hobby farms.</p>
            <div className="hero-ctas">
              <a className="btn btn-primary btn-lg" href={SITE.phoneHref}>Call or Text {SITE.phone}</a>
            </div>
          </div>
        </div>
      </section>
      <div className="video-banner vb-home">
        <video className="vb-d" src="/video/banner-desktop.mp4" poster="/video/banner-poster.jpg" muted loop playsInline preload="none" aria-label="Coastal K9 detection dog searching a hotel room" />
        <video className="vb-m" src="/video/banner-mobile.mp4" poster="/video/banner-poster.jpg" muted loop playsInline preload="none" aria-label="Coastal K9 detection dog searching a hotel room" />
        <BannerVideo />
      </div>

      <section className="section" aria-labelledby="h-div">
        <div className="wrap">
          <div className="section-head">
            <span className="kicker">What we do</span>
            <h2 id="h-div">Bed bug and rodent control for homes, farms and businesses</h2>
            <p>Residential, commercial, multifamily and industrial. A certified detection team confirms what is there and where, before anyone treats.</p>
          </div>
          <div className="cards cards-2">
            {DIVISIONS.map((d) => (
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
          <h3 style={{ marginTop: 34 }}>More services</h3>
          <ul className="chips">{MORE.map((m) => <li key={m.href}><Link href={m.href}>{m.label}</Link></li>)}<li><Link href="/services/">All services →</Link></li></ul>
        </div>
      </section>

      <section className="section soft" aria-labelledby="h-aiken">
        <div className="wrap">
          <div className="section-head">
            <span className="kicker">Made for Aiken</span>
            <h2 id="h-aiken">Pest control for Aiken&apos;s families, horses and pets</h2>
            <p>Aiken is a strong family and animal community. People come to stay with their horses and pets for weeks or months at a time, international polo teams train and compete here, and the area is full of hobby farms, cattle ranches and a very active sports community. Our pest control is planned around that life: we find exactly where the problem is first, treat only where it is needed, and when bait is truly needed, we use it in a targeted way and on a much smaller scale.</p>
          </div>
          <ul className="aiken-list">
            <li><b><Link href="/farm-rodent-control/">Barns, stables, hobby farms and ranches</Link></b>Rats and mice cleared out of feed rooms, tack rooms, hay lofts and chicken coops, with the gaps sealed so they stay out.</li>
            <li><b><Link href="/bed-bug-control/">Homes and seasonal rentals</Link></b>K9 bed bug inspections for families and visitors who stay for the season, so problems are found before they spread.</li>
            <li><b><Link href="/home-pest-plan/">Yards where families play</Link></b>Year-round home pest control, plus mosquito, fire ant and mole control, so you can get back outside.</li>
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="h-kim">
        <div className="wrap split">
          <div className="k-founder home-founder" dangerouslySetInnerHTML={{ __html: imgTag('founder-portrait', 'Kim Camera, founder of Coastal K9 and Pest Solutions, with a Jack Russell terrier', { sizes: '(max-width: 860px) 80vw, 360px' }) }} />
          <div>
            <span className="kicker">Our founder</span>
            <h2 id="h-kim">Meet Kim Camera, Founder of Coastal K9 and Pest Solutions</h2>
            <p>Kim Camera is a retired FEMA K9 handler who served with Tennessee Task Force 1, with 28+ years handling working dogs. Her dream was a pest control company that could stop large rodent infestations quickly, without relying on rodenticide. When bait is truly needed, we use it in a targeted way and on a much smaller scale.</p>
            <p>Winner of the 2026 NPMA Impact Award and the 2026 Heart of the Industry Award from Women in Pest Control.</p>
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
            <p>Same-week service within about 60 miles of our Windsor base, plus scheduled service across South Carolina, including Greenville and Charleston.</p>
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
