import { SITE } from '@/lib/site';

export default function ProofStrip() {
  const items = ['Founded by Kim Camera, retired FEMA K9 handler', '2026 NPMA Impact Award', '18 working detection dogs', 'CPDA & ICRWDA certified K9 teams', 'Licensed SC pest control company'];
  return (
    <div className="proofstrip">
      <ul className="wrap proofstrip-in" tabIndex={0} aria-label="Why Coastal K9 and Pest Solutions">
        {items.map((t) => <li key={t}>{t}</li>)}
        <li>
          <a href={SITE.bbb.url} target="_blank" rel="noopener">BBB A+ accredited</a> (listed as {SITE.bbb.listedAs})
        </li>
      </ul>
    </div>
  );
}
