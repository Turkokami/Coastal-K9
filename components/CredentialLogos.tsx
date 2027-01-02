'use client';
import { usePathname } from 'next/navigation';
import { SITE } from '@/lib/site';
// Certification and professional membership logos, shown at the bottom of every page.
const certs = [
  { src: '/media/logos/cpda.webp', w: 360, h: 183, alt: 'Canine Pest Detection Association (CPDA)' },
  { src: '/media/logos/icrwda.webp', w: 240, h: 240, alt: 'International Casino & Resort Working Dog Association (ICRWDA)' },
];
const members = [
  { src: '/media/logos/scpca.webp', w: 563, h: 200, alt: 'South Carolina Pest Control Association' },
  { src: '/media/logos/nwcoa.webp', w: 202, h: 200, alt: 'National Wildlife Control Operators Association (NWCOA)' },
  { src: '/media/logos/npma.webp', w: 307, h: 104, alt: 'National Pest Management Association (NPMA)' },
];

// Kim (18 Dec 2026): on the home page, show the awards in this section and the social links right under it.
const awards = [
  { title: '2026 NPMA Impact Award', sub: 'Women in Pest Management' },
  { title: '2026 Heart of the Industry Award', sub: 'Women in Pest Control' },
];
const socialIcon: Record<string, string> = {
  Facebook: 'M14 8.5V6.8c0-.8.5-1.3 1.4-1.3H17V2.2C16.4 2.1 15.3 2 14.3 2 11.8 2 10.4 3.5 10.4 6.1v2.4H7.6v3.6h2.8V22H14v-9.9h2.8l.5-3.6z',
  Instagram: 'M12 7.3A4.7 4.7 0 1 0 12 16.7 4.7 4.7 0 1 0 12 7.3zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm4.9-8.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2zM20.9 7.6c-.1-1.6-.4-3-1.6-4.2S16.6 1.8 15 1.7c-1.6-.1-6.4-.1-8 0-1.6.1-3 .4-4.2 1.6S1.8 6 1.7 7.6c-.1 1.6-.1 6.4 0 8 .1 1.6.4 3 1.6 4.2s2.6 1.5 4.2 1.6c1.6.1 6.4.1 8 0 1.6-.1 3-.4 4.2-1.6s1.5-2.6 1.6-4.2c.1-1.6.1-6.4 0-8zm-2 9.8a3.3 3.3 0 0 1-1.8 1.8c-1.3.5-4.3.4-5.1.4s-3.9.1-5.1-.4a3.3 3.3 0 0 1-1.8-1.8c-.5-1.3-.4-4.3-.4-5.1s-.1-3.9.4-5.1A3.3 3.3 0 0 1 6.9 4.8c1.3-.5 4.3-.4 5.1-.4s3.9-.1 5.1.4a3.3 3.3 0 0 1 1.8 1.8c.5 1.3.4 4.3.4 5.1s.1 3.9-.4 5.1z',
};
socialIcon.LinkedIn = 'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4z';
socialIcon.Nextdoor = 'M12 2.5 1.5 11l1.3 1.6L5 10.8V21h5.5v-6h3v6H19V10.8l2.2 1.8 1.3-1.6z';
const socialHandle: Record<string, string> = { Facebook: 'facebook.com/Ck9ps', Instagram: '@coastalk9ps', Nextdoor: 'Coastal K9', LinkedIn: 'Kim Camera' };

export default function CredentialLogos({ onHome = false }: { onHome?: boolean }) {
  const path = usePathname();
  // The home page shows these right under its top section, so skip the bottom band there.
  if (!onHome && path === '/') return null;
  return (
    <section className="section dark cred-logos" aria-label="Certifications and professional memberships">
      <div className="wrap">
        <div className="logo-group">
          <h3>Certifications</h3>
          <ul className="logo-row">
            {certs.map((l) => <li key={l.src}><img src={l.src} alt={l.alt} width={l.w} height={l.h} loading="lazy" /></li>)}
            <li><span className="logo-licensed"><img src="/media/logos/scpca.webp" alt="South Carolina Pest Control Association" width={563} height={200} loading="lazy" /><b>Fully licensed</b></span></li>
          </ul>
        </div>
        <div className="logo-group">
          <h3>Professional Memberships</h3>
          <ul className="logo-row">
            {members.map((l) => <li key={l.src}><img src={l.src} alt={l.alt} width={l.w} height={l.h} loading="lazy" /></li>)}
            <li title="Urban Pest Management Technical Committee (UPMTC)"><span className="logo-text">UPMTC<small>Urban Pest Management Technical Committee</small></span></li>
          </ul>
        </div>
        {onHome && (
          <>
            <div className="logo-group">
              <h3>Awards</h3>
              <ul className="logo-row award-row">
                {awards.map((a) => (
                  <li key={a.title}>
                    <a href="/awards-and-recognition/" className="award-tile">
                      <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="9" r="5.5"/><path d="m8.5 13.5-1.5 7.5 5-3 5 3-1.5-7.5"/></svg>
                      <span className="logo-text">{a.title}<small>{a.sub}</small></span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="logo-group">
              <h3>Follow Us</h3>
              <ul className="social-tiles">
                {SITE.social.map((s) => (
                  <li key={s.name}>
                    <a href={s.url} rel="noopener me" target="_blank">
                      <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><path d={socialIcon[s.name] ?? ''} /></svg>
                      <span><b>{s.name}</b> {socialHandle[s.name] ?? ''}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
