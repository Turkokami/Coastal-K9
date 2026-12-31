import type { Metadata } from 'next';
import FounderCard from '@/components/FounderCard';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PAGES, getPage, renderBody, img, imgTag, related, plain, byKind, MEDIA, Page, seoTitle, SERVICE_PESTS, CROSS_LINKS, TOPICS, postTopic, PEST_GROUPS } from '@/lib/content';
import { KIND_PARENT, SITE } from '@/lib/site';
import { pageGraph } from '@/lib/schema';
import Hero from '@/components/Hero';
import BannerVideo from '@/components/BannerVideo';
import JsonLd from '@/components/JsonLd';
import CtaBand, { ReviewCards } from '@/components/CtaBand';
import Byline from '@/components/Byline';
import Related, { CardGrid } from '@/components/Related';
import InspectionForm from '@/components/InspectionForm';
import { ServiceCoverage, coverageLine, coverageTier } from '@/components/ServiceCoverage';
import { inBatCounty, inGooseArea } from '@/lib/territory';

export const dynamicParams = false;

export function generateStaticParams() {
  return PAGES.filter((p) => p.path !== '/' && p.kind !== 'redirect').map((p) => ({ slug: p.path.split('/').filter(Boolean) }));
}

const pathOf = (slug: string[]) => '/' + slug.join('/') + '/';

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getPage(pathOf(slug));
  if (!p) return {};
  const m = p.heroImage ? MEDIA[p.heroImage] : undefined;
  const og = m ? m.sizes[m.sizes.length - 1].src : '/brand/og-default.jpg';
  return {
    title: { absolute: seoTitle(p) },
    description: p.description,
    alternates: { canonical: p.path },
    robots: p.noindex ? { index: false, follow: true } : undefined,
    openGraph: { title: seoTitle(p), description: p.description, url: p.path, images: [{ url: og }], type: p.kind === 'post' ? 'article' : 'website' },
    twitter: { card: 'summary_large_image', title: seoTitle(p), description: p.description, images: [og] },
  };
}

function crumbsFor(p: Page) {
  const c = [{ label: 'Home', href: '/' }];
  const parent = KIND_PARENT[p.kind];
  if (parent && parent.href !== p.path) c.push(parent);
  if (p.path.startsWith('/nationwide-k9-rodent-detection/') && p.path !== '/nationwide-k9-rodent-detection/' && parent?.href !== '/nationwide-k9-rodent-detection/')
    c.push({ label: 'Nationwide K9 Rodent', href: '/nationwide-k9-rodent-detection/' });
  c.push({ label: plain(p.h1).replace(/\s*[—–].*$/, '').slice(0, 60), href: p.path });
  return c;
}

const RELATED_TITLE: Record<string, string> = {
  'city-service': 'More K9 detection services near you', city: 'Other communities we serve', neighborhood: 'More Aiken neighborhoods',
  pest: 'More from the pest library', post: 'Keep reading', commercial: 'Other commercial programs', nationwide: 'Nationwide program detail', service: 'Related services',
};

const LONGFORM = new Set(['service', 'commercial', 'nationwide', 'city-service', 'city', 'neighborhood', 'post']);


function localCall(p: Page): string | null {
  if (p.kind !== 'post') return null;
  const s = p.path;
  // no extra bat call-out: every bat article opens with its own box linking /bat-removal/ (Assignment 004-A, 17 Dec 2026)
  if (/bat|white-nose/.test(s)) return null;
  if (/spider/.test(s)) return 'Spiders in your home in Aiken, North Augusta or Columbia? <a href="tel:8032263155">Call or text 803-226-3155</a> or see <a href="/spider-control/">spider control</a>.';
  if (/rat|rodent/.test(s)) return 'Rats or mice in Aiken, North Augusta or Columbia? <a href="tel:8032263155">Call or text 803-226-3155</a> or see <a href="/rat-mouse-control/">rat &amp; mouse control</a>.';
  return null;
}

/** Town or neighborhood name for the coverage block ("Aiken, SC"); none on commercial, nationwide and hub pages. */
function placeName(p: Page): string | undefined {
  if (p.citySvc) return p.citySvc.city.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) + ', SC';
  if (p.kind === 'city' || p.kind === 'neighborhood') return plain(p.h1).replace(/^.* in (the )?/i, '').replace(/^(The )/, 'the ');
  return undefined;
}

/** Assignment 004-A: town and neighborhood pages in Aiken County or Lexington County also list bat removal. */
function batTown(p: Page): boolean {
  if (p.kind === 'neighborhood') return true; // every neighborhood page is in Aiken
  return inBatCounty(placeName(p)?.replace(/,\s*(SC|South Carolina)$/i, ''));
}

export default async function Route({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const p = getPage(pathOf(slug));
  if (!p || p.kind === 'redirect') notFound();
  const crumbs = crumbsFor(p);
  let raw = p.body;
  // the lead photo is shown in the hero — don't repeat it at the top of the body
  if (p.heroImage) {
    const m = new RegExp(`<figure[^>]*>(?:(?!</figure>)[\\s\\S])*?src="media:${p.heroImage}"(?:(?!</figure>)[\\s\\S])*?</figure>`).exec(raw);
    if (m && m.index < 2500) raw = raw.slice(0, m.index) + raw.slice(m.index + m[0].length);
  }
  if (p.kind === 'hub-pests') raw = raw.split('<h2')[0];
  const body = renderBody(raw);
  // Pages that set their own section order (p.ownBlocks): text and shared blocks alternate.
  const own = p.ownBlocks ? body.split(/<!--block:(\w+)-->/) : null;
  const rel = related(p);
  const showToc = p.toc.length >= 4 && LONGFORM.has(p.kind) && !p.body.includes('k-toc');

  // ---------- special templates ----------
  if (p.kind === 'contact') {
    return (
      <>
        <Hero p={p} crumbs={crumbs} aside="form" />
        <div className="wrap page single">
          <article className="content">
            <div dangerouslySetInnerHTML={{ __html: body }} />
            <h2>Call, text or write to us</h2>
            <p><b>{SITE.name}</b><br />{SITE.address.city}, {SITE.address.region} {SITE.address.zip}<br />
              <a href={SITE.phoneHref}>{SITE.phone}</a> · <a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
            <p>{SITE.hours.map((h) => `${h.label}: ${h.value}`).join(' · ')}</p>
            <p>Browse our services in <Link href="/pest-control-aiken-south-carolina/">Aiken</Link> and <Link href="/pest-control-lexington-sc/">Lexington</Link>.</p>
            <p>{SITE.hotline}</p>
            <p>South Carolina Pest Control Business License No. {SITE.license.number}, held by {SITE.legalName} and issued by {SITE.license.issuer}. <a href={SITE.license.issuerUrl} target="_blank" rel="noopener">Verify licensing</a></p>
            <iframe loading="lazy" title="Map: Coastal K9 and Pest Solutions, Windsor SC" src="https://www.google.com/maps?q=Windsor,+SC+29856&output=embed" style={{ width: '100%', minHeight: 360, border: 0, borderRadius: 14 }} />
          </article>
        </div>
        <JsonLd data={pageGraph(p, crumbs)} />
      </>
    );
  }
  if (p.kind === 'utility') {
    return (
      <>
        <section className="hero"><div className="wrap hero-in noimg">
          <div><h1 dangerouslySetInnerHTML={{ __html: p.hero.h1 || p.h1 }} />
            <div className="lead" dangerouslySetInnerHTML={{ __html: body }} />
            <div className="hero-ctas"><a className="btn btn-primary btn-lg" href={SITE.phoneHref}>Call {SITE.phone}</a><Link className="btn btn-outline-light btn-lg" href="/services/">Explore services</Link></div>
          </div></div></section>
      </>
    );
  }

  const listing =
    p.kind === 'hub-blog' ? (
      <>
        {/* Kim (10 Dec 2026): newest articles first, at the top of the blog. */}
        <section aria-labelledby="latest"><h2 id="latest">Latest articles</h2><CardGrid pages={byKind('post').slice().sort((a, b) => (b.date || '').localeCompare(a.date || '')).slice(0, 6)} /></section>
        <nav aria-label="Blog topics"><ul className="chips">{TOPICS.map((t) => <li key={t.key}><a href={`#${t.key}`}>{t.label}</a></li>)}</ul></nav>
        {TOPICS.map((t) => {
          const posts = byKind('post').filter((x) => postTopic(x) === t.key).sort((a, b) => (b.date || '').localeCompare(a.date || ''));
          return posts.length ? <section key={t.key} aria-labelledby={t.key}><h2 id={t.key}>{t.label}</h2><CardGrid pages={posts} /></section> : null;
        })}
      </>
    ) :
    p.kind === 'hub-pests' ? (
      <>
        {PEST_GROUPS.map((g) => (
          <section key={g.label} aria-label={g.label}>
            <h2>{g.label}</h2>
            <CardGrid withImage={false} more="Identify & control" pages={g.slugs.map((x) => getPage(`/pest-library/${x}/`)!).filter(Boolean)} />
          </section>
        ))}
      </>
    ) :
    p.kind === 'hub-areas' ? (
      <>
        <h2>South Carolina communities</h2>
        <ul className="chips">{byKind('city').map((c) => <li key={c.path}><Link href={c.path}>{plain(c.h1).replace(/^Pest Control in /, '').replace(/,? South Carolina.*$/, '')}</Link></li>)}</ul>
        <h2>Aiken neighborhoods</h2>
        <ul className="chips">{byKind('neighborhood').map((c) => <li key={c.path}><Link href={c.path}>{plain(c.h1).replace(/^Pest Control in /, '').replace(/\s*[–—-]\s*Aiken.*$/, '')}</Link></li>)}</ul>
        <h2>K9 detection, goose and bird services by city</h2>
        <ul className="chips">{byKind('city-service').map((c) => <li key={c.path}><Link href={c.path}>{plain(c.h1)}</Link></li>)}</ul>
      </>
    ) : null;

  const wide = ['hub-blog', 'hub-areas', 'hub-services', 'hub-pests', 'gallery', 'videos', 'awards', 'press', 'coupons', 'about'].includes(p.kind);

  // On some pages the headline and Call button come first and the video sits under them (fix-first review, Dec 2026: phones).
  const banner = p.bannerVideo ? (
        <div className={`video-banner${p.bannerPhoto && img(p.bannerPhoto) ? ' vb-split' : ''}`}>
          <video className="vb-d" src={`/video/${p.bannerVideo}-desktop.mp4`} poster={`/video/${p.bannerVideo}-poster.webp`} muted loop playsInline preload="none" aria-label={p.bannerVideoLabel || ''} />
          <video className="vb-m" src={`/video/${p.bannerVideo}-mobile.mp4`} poster={`/video/${p.bannerVideo}-poster.webp`} muted loop playsInline preload="none" aria-label={p.bannerVideoLabel || ''} />
          {p.bannerVideoCaption ? <p className="vb-caption">{p.bannerVideoCaption}</p> : null}
          {p.bannerPhoto && img(p.bannerPhoto) ? <span className="vb-photo" dangerouslySetInnerHTML={{ __html: imgTag(p.bannerPhoto, undefined, { eager: true, sizes: '(max-width: 900px) 100vw, 42vw' }) }} /> : null}
          <BannerVideo />
        </div>
      ) : p.banner && p.banner.length ? (
        <div className="photo-banner">
          {p.banner.filter((n) => img(n)).map((n, i) => <span key={n} dangerouslySetInnerHTML={{ __html: imgTag(n, undefined, { eager: i === 0, sizes: '34vw' }) }} />)}
        </div>
      ) : null;

  return (
    <>
      {p.bannerAfterHero ? null : banner}
      {/* Blog posts and the blog page: the article comes first and the inspection form goes at the bottom (Kim, 10 Dec 2026). */}
      <Hero p={p} crumbs={crumbs} aside={p.kind === 'post' || p.kind === 'hub-blog' ? 'none' : p.bannerVideo || (p.banner && p.banner.length) ? 'none' : p.kind === 'pest' || p.kind === 'hub-pests' ? 'form' : 'auto'} />
      {p.bannerAfterHero ? banner : null}
      <div className={`wrap page${wide ? ' single' : ''}`}>
        <article className="content">
          {!own && (LONGFORM.has(p.kind) || p.kind === 'pest') ? <Byline modified={p.modified} label="Reviewed by" /> : null}
          {localCall(p) ? <p className="local-call" dangerouslySetInnerHTML={{ __html: localCall(p)! }} /> : null}
          {CROSS_LINKS[p.path] ? <p className="k-xref" dangerouslySetInnerHTML={{ __html: CROSS_LINKS[p.path] }} /> : null}
          {p.kind === 'hub-blog' ? <>{listing}<div dangerouslySetInnerHTML={{ __html: body }} /></> : own ? own.map((s, i) => i % 2 === 0
            ? <div key={i} dangerouslySetInnerHTML={{ __html: s }} />
            : s === 'founder' ? <FounderCard key={i} />
            : s === 'reviews' ? <ReviewCards key={i} />
            : s === 'request' ? <section key={i} id="inspection" className="hero-card k-bottom-form" style={{ scrollMarginTop: 50 }} aria-label="Request an inspection"><InspectionForm compact heading="Request an inspection" /></section>
            : null)
            : <><div dangerouslySetInnerHTML={{ __html: body }} />{listing}</>}
          {own ? <Byline modified={p.modified} label="Reviewed by" /> : null}
          {/* Revision 3-B.4: cumulative service territories (Kim, 13 Dec 2026). */}
          {coverageLine(p.path) ? <p className="k-area k-coverage-line">{coverageLine(p.path)}</p> : null}
          {coverageTier(p) && !own ? <ServiceCoverage tier={coverageTier(p)!} place={placeName(p)} bats={batTown(p)} geese={p.kind === 'neighborhood' || inGooseArea(placeName(p)?.replace(/,\s*(SC|South Carolina)$/i, ''))} /> : null}
          {['commercial', 'nationwide'].includes(p.kind) ? <p className="k-docs">Professional licensing, insurance documentation and applicable K9 certifications are available upon request.</p> : null}
          {['service', 'city-service', 'commercial', 'city', 'neighborhood', 'nationwide'].includes(p.kind) && !own ? <FounderCard /> : null}
          {SERVICE_PESTS[p.path] ? (
            <section aria-labelledby="pests-h" className="k-intro" style={{ marginTop: 32 }}>
              <h2 id="pests-h" style={{ marginTop: 0 }}>Pests this service covers</h2>
              <p>Identification, signs and prevention for each one in our pest library:</p>
              <ul className="chips">{SERVICE_PESTS[p.path].map((x) => getPage(x)).filter(Boolean).map((x) => <li key={x!.path}><Link href={x!.path}>{plain(x!.h1).replace(/\s*[—–].*$/, '')}</Link></li>)}</ul>
            </section>
          ) : null}
          {p.kind === 'post' || p.kind === 'hub-blog' ? <section className="hero-card k-bottom-form" aria-label="Request an inspection"><InspectionForm compact /></section> : null}
          {p.kind === 'pest' ? (
            <p><Link href="/pest-library/">← Back to the pest library</Link></p>
          ) : null}
        </article>
        {wide ? null : (
          <aside className="side" aria-label="Page tools">
            <div className="side-sticky">
              <div className="side-box side-call">
                <h2>Talk to a certified K9 team</h2>
                <p>Family-owned, based in Windsor SC. Same-week inspections across the CSRA &amp; Midlands.</p>
                <a className="btn btn-primary" href={SITE.phoneHref}>Call {SITE.phone}</a>
                <Link className="btn btn-outline-light" href="/contact/#inspection">Request an Inspection</Link>
              </div>
              {/* ChatGPT audit (Dec 2026): promote the Four Season Home Protection Plans on home-owner pages. Wording from /home-pest-plan/. */}
              {['service', 'city', 'neighborhood', 'pest'].includes(p.kind) && p.path !== '/home-pest-plan/' && !/goose|bird|nationwide|commercial/.test(p.path) ? (
                <div className="side-box side-plan">
                  <h2>Four Season Home Protection Plans</h2>
                  <p>Quarterly full pest control with free callbacks. Choose the Four Season Home Protection Plan or the Four Season Home Advantage Protection Plan.</p>
                  <Link className="btn btn-teal" href="/home-pest-plan/">See the plans</Link>
                </div>
              ) : null}
              {showToc ? (
                <nav className="side-box" aria-label="On this page">
                  <h2>On this page</h2>
                  <ol>{p.toc.slice(0, 14).map((t) => <li key={t.id}><a href={`#${t.id}`}>{t.text}</a></li>)}</ol>
                </nav>
              ) : null}
              {rel.length ? (
                <nav className="side-box" aria-label="Related">
                  <h2>Related</h2>
                  <ul>{rel.slice(0, 6).map((r) => <li key={r.path}><Link href={r.path}>{plain(r.h1).slice(0, 70)}</Link></li>)}</ul>
                </nav>
              ) : null}
            </div>
          </aside>
        )}
      </div>
      {['commercial', 'nationwide'].includes(p.kind) ? (
        <section className="section soft" aria-label="Request a commercial assessment"><div className="wrap" style={{ maxWidth: 820 }}>
          <InspectionForm commercial heading={p.kind === 'nationwide' ? 'Scope a nationwide K9 rodent program' : 'Request a commercial assessment'} />
        </div></section>
      ) : null}
      {rel.length && !wide && !(/bed.?bug/i.test(p.path) && p.body.includes('id="related-services"')) ? <Related title={RELATED_TITLE[p.kind] || 'Related'} pages={rel} /> : null}
      {own ? null : <CtaBand />}
      <JsonLd data={pageGraph(p, crumbs)} />
    </>
  );
}
