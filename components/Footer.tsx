import Link from 'next/link';
import { FOOTER_GROUPS, SITE } from '@/lib/site';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="wrap foot-grid">
        <div className="foot-nap">
          <img src="/brand/logo-transparent.webp" alt={SITE.name} width={240} height={67} loading="lazy" />
          <p className="foot-tag">{SITE.tagline}</p>
          <address>
            <b>{SITE.name}</b><br />
            {SITE.address.city}, {SITE.address.region} {SITE.address.zip}<br />
            <a href={SITE.phoneHref}>{SITE.phone}</a><br />
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </address>
          <dl className="hours">
            {SITE.hours.map((h) => (<div key={h.label}><dt>{h.label}</dt><dd>{h.value}</dd></div>))}
          </dl>
          <p className="foot-tag">{SITE.hotline}</p>
          <ul className="social">
            {SITE.social.map((s) => (<li key={s.name}><a href={s.url} rel="noopener me" target="_blank">{s.name}</a></li>))}
          </ul>
        </div>
        {FOOTER_GROUPS.map((g) => (
          <nav key={g.title} aria-label={g.title} className="foot-col">
            <h2>{g.title}</h2>
            <ul>{g.links.map((l) => (<li key={l.href + l.label}><Link href={l.href}>{l.label}</Link></li>))}</ul>
          </nav>
        ))}
      </div>
      <div className="wrap foot-creds">
        <span>Credentials:</span>
        {SITE.credentials.map((c) => (<a key={c.abbr} href={c.url} rel="noopener" target="_blank" title={c.name}>{c.abbr}</a>))}
        <span>· FEMA US&amp;R-trained handler · Licensed pest control technician</span>
      </div>
      {/* Assignment 002-B: license block on every page, with a link to the licensing authority's "Verify a license" page. */}
      <div className="wrap foot-license">
        <b>{SITE.name}</b>
        {SITE.insured ? <span>Licensed and Insured</span> : <span>Licensed</span>}
        <span>South Carolina Pest Control Business License No. {SITE.license.number} (license holder: {SITE.legalName})</span>
        <span>Licensed through {SITE.license.issuer}. <a href={SITE.license.issuerUrl} target="_blank" rel="noopener">Verify licensing</a></span>
      </div>
      <div className="wrap foot-legal">
        <span>© {year} {SITE.name}. All rights reserved.</span>
        <span>General pest control within about 50 miles of Windsor. Bed bug treatment and bird exclusion across South Carolina. K9 goose management in Aiken, Lexington and Richland counties and North Augusta only. Bat and armadillo removal and exclusion in Aiken and Lexington counties only. Mole control in Aiken and Lexington counties and North Augusta only. K9 bed bug inspections and all rodent services nationwide.</span>
      </div>
    </footer>
  );
}
