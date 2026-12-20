import { SITE } from '@/lib/site';

export default function ProofStrip() {
  const items = ['Founded by Kim Camera, retired FEMA K9 handler', '2026 NPMA Impact Award', '18 working detection dogs', 'CPDA & ICRWDA certified K9 teams', SITE.license.label];
  return (
    <div className="proofstrip">
      <ul className="wrap proofstrip-in" tabIndex={0} aria-label="Why Coastal K9 and Pest Solutions">
        {items.map((t) => <li key={t}>{t}</li>)}
        {/* Assignment 004-D (Kim, 20 Dec 2026): BBB line removed until the profile is corrected to Coastal K9 and Pest Solutions and re-verified (SITE.bbb). */}
      </ul>
    </div>
  );
}
