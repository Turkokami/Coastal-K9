import Link from 'next/link';
import { SITE, REVIEWS } from '@/lib/site';
/** The same three Google reviews, for a page that has its own reviews section. */
export function ReviewCards() {
  return (
    <>
      <div className="k-grid">
        {REVIEWS.map((r) => (
          <figure key={r.name} className="k-card" style={{ margin: 0 }}>
            <blockquote style={{ margin: 0 }}>“{r.text}”</blockquote>
            <figcaption style={{ marginTop: 8 }}>{r.name}, Google review</figcaption>
          </figure>
        ))}
      </div>
      <p><a href={SITE.readReviewsUrl} target="_blank" rel="noopener">Rated {SITE.rating.value}★ on Google: read our reviews</a></p>
    </>
  );
}

export default function CtaBand({ title = 'Not sure what you’re dealing with?', text = 'Let a certified detection team find out — before anyone treats. Same-week inspections across Aiken, the CSRA and the Midlands.' }: { title?: string; text?: string }) {
  return (
    <section className="ctaband" aria-label="Request an inspection">
      <div className="wrap ctaband-in">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
          <p className="ctaband-note"><a href={SITE.readReviewsUrl} target="_blank" rel="noopener">Rated {SITE.rating.value}★ on Google: read our reviews</a> · <Link href="/pest-control-coupons/">See current coupons</Link></p>
        </div>
        <div className="ctaband-btns">
          <Link className="btn btn-primary btn-lg" href="/contact/#inspection">Request an Inspection</Link>
          <a className="btn btn-outline-light btn-lg" href={SITE.phoneHref}>Call {SITE.phone}</a>
        </div>
      </div>
      <div className="wrap ctaband-reviews">
        {REVIEWS.map((r) => (
          <figure key={r.name}>
            <blockquote><span role="img" aria-label="5 out of 5 stars">★★★★★</span> “{r.text}”</blockquote>
            <figcaption>{r.name}, Google review</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
