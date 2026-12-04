import Link from 'next/link';

/** Visible expert byline: Kim reviews every service, town and library page (Keystone audit, Dec 2026). */
export default function Byline({ modified, label = 'Written & reviewed by' }: { modified?: string; label?: string }) {
  const d = modified ? new Date(modified + 'Z') : null;
  return (
    <div className="byline">
      <div>
        <div>{label} <Link href="/about/"><b>Kim Camera</b></Link>, founder and retired FEMA K9 trainer and handler (Tennessee Task Force 1)</div>
        <div className="byline-sub">CPDA · ICRWDA{d ? <> · Updated <time dateTime={d.toISOString().slice(0, 10)}>{d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</time></> : null}</div>
      </div>
    </div>
  );
}
