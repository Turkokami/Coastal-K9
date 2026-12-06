import Link from 'next/link';
import { SITE } from '@/lib/site';
// ChatGPT audit (Dec 2026): Call, Text and Inspection on the phone bottom bar. Taps on tel:/sms: links are counted in ClientEnhance.
export default function MobileBar() {
  return (
    <div className="mobilebar" role="region" aria-label="Quick contact">
      <a className="btn btn-primary" href={SITE.phoneHref} aria-label={`Call ${SITE.phone}`}>Call</a>
      <a className="btn btn-teal" href={SITE.smsHref} aria-label={`Text ${SITE.phone}`}>Text</a>
      <Link className="btn btn-light" href="/contact/#inspection">Get Inspection</Link>
    </div>
  );
}
