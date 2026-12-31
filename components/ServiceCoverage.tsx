import Link from 'next/link';
import { NATIONWIDE, SOUTH_CAROLINA, LOCAL, LOCAL_AREA_TEXT, SERVICE_TIER, SC_TIER_TOWNS, SC_PLACES, COUNTY_SERVICES, COUNTY_AREA_TEXT, MOLE_SERVICES, MOLE_AREA_TEXT, GOOSE_SERVICES, GOOSE_AREA_TEXT, splitCountyNote } from '@/lib/territory';

const Chips = ({ list }: { list: { label: string; href: string }[] }) => (
  <ul className="chips">{list.map((s) => <li key={s.label}><Link href={s.href}>{s.label}</Link></li>)}</ul>
);

/** Revision 3-B.4: cumulative service territories (Kim, 13 Dec 2026). Shown on town, neighborhood, town-service, commercial and nationwide pages. */
export function ServiceCoverage({ place, tier, bats = false, geese = false }: { place?: string; tier: 'local' | 'sc' | 'all'; bats?: boolean; geese?: boolean }) {
  const where = place ? `in ${place}` : '';
  return (
    <section aria-labelledby="coverage-h" className="k-intro k-coverage" style={{ marginTop: 32 }}>
      <h2 id="coverage-h" style={{ marginTop: 0 }}>{place ? `Services available ${where}` : 'Where we offer each service'}</h2>
      {tier === 'all' ? <p>Our service areas build on each other: South Carolina gets every nationwide service, and our local area adds general pest control. The exceptions are bat and armadillo removal and exclusion, which we offer in Aiken County and Lexington County only; mole control, which we offer in Aiken County, Lexington County and North Augusta only; and goose management, which we offer in Aiken County, Lexington County, Richland County and North Augusta only.</p> : null}
      <h3>K9 bed bug inspections and all rodent services{tier === 'all' ? ' (nationwide)' : ''}</h3>
      <Chips list={NATIONWIDE} />
      <h3>Bed bug treatment and bird exclusion{tier === 'all' ? ' (anywhere in South Carolina)' : ''}</h3>
      <Chips list={SOUTH_CAROLINA} />
      {tier === 'sc' ? (
        <p>General pest control, including ants, cockroaches, spiders, mosquitoes and flies, is offered {LOCAL_AREA_TEXT}.</p>
      ) : (
        <>
          <h3>Local pest control{tier === 'all' ? ` (${LOCAL_AREA_TEXT.replace(/, including.*/, '')})` : ''}</h3>
          <Chips list={LOCAL} />
          {tier === 'all' ? <p>Local means {LOCAL_AREA_TEXT}.</p> : null}
        </>
      )}
      {/* Kim, 30 Dec 2026: goose management is Aiken, Lexington and Richland counties plus North Augusta only */}
      {tier === 'all' || geese ? (
        <>
          <h3>K9 goose management{tier === 'all' ? ` (${GOOSE_AREA_TEXT})` : ''}</h3>
          <Chips list={GOOSE_SERVICES} />
        </>
      ) : null}
      {/* Assignment 004-A/004-D: bat and armadillo removal are Aiken County and Lexington County only, so it shows on the all-areas view and on town pages in those counties */}
      {tier === 'all' || bats ? (
        <>
          <h3>Bat and armadillo removal and exclusion{tier === 'all' ? ` (${COUNTY_AREA_TEXT})` : ''}</h3>
          <Chips list={COUNTY_SERVICES} />
          <h3>Mole control{tier === 'all' ? ` (${MOLE_AREA_TEXT})` : ''}</h3>
          <Chips list={MOLE_SERVICES} />
          {tier === 'all' ? <p>Some towns cross a county line, such as North Augusta, Irmo, Cayce and Batesburg-Leesville. There, bat, armadillo and mole services cover only the Aiken County or Lexington County part, except that mole control covers all of North Augusta. We confirm your property&apos;s county when you book.</p> : null}
          {tier !== 'all' && splitCountyNote(place) ? <p>{/north augusta/i.test(place ?? '') ? 'Mole control covers all of North Augusta. Bat and armadillo removal and exclusion are offered only in ' : 'These are offered only in '}{splitCountyNote(place)}. We confirm your property&apos;s county when you book; a city name or ZIP code is not enough.</p> : null}
        </>
      ) : null}
      {tier === 'all' ? null : <p><Link href="/service-areas/#coverage-h">See where we offer each service →</Link></p>}
    </section>
  );
}

/** One-line note for single-tier service pages. */
export function coverageLine(path: string): string | null {
  const t = SERVICE_TIER[path];
  if (t === 'nationwide') return `Where we offer this: nationwide, including all of South Carolina (${SC_PLACES} and everywhere in between).`;
  if (t === 'sc') return `Where we offer this: anywhere in South Carolina, including ${SC_PLACES}. Our K9 bed bug inspections and all of our rodent services are also available nationwide.`;
  if (t === 'counties') {
    const goose = path.includes('goose');
    const what = goose ? 'goose management' : path === '/wildlife-removal/' ? 'armadillo removal or exclusion' : path === '/mole-control/' ? 'mole control' : 'bat removal or exclusion';
    return `Where we offer this: ${goose ? GOOSE_AREA_TEXT : path === '/mole-control/' ? MOLE_AREA_TEXT : COUNTY_AREA_TEXT}. We do not offer ${what} in other counties, statewide or out of state.`;
  }
  if (t === 'local') return `Where we offer this: ${LOCAL_AREA_TEXT}. Customers here also get our South Carolina services (bed bug treatment and bird exclusion) and our nationwide services (K9 bed bug inspections and all rodent services).`;
  return null;
}

export function coverageTier(p: { path: string; kind: string }): 'local' | 'sc' | 'all' | null {
  if (['city', 'neighborhood', 'city-service'].includes(p.kind)) return SC_TIER_TOWNS.has(p.path) ? 'sc' : 'local';
  if (['commercial', 'nationwide', 'hub-areas'].includes(p.kind)) return 'all';
  return null;
}
