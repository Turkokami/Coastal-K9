import type { NextRequest } from 'next/server';

// Production builds must only be reachable on ck9ps.com. Vercel also serves every production build on
// *.vercel.app names (coastal-k9.vercel.app, the team alias and a unique URL per deployment), and Google
// indexed one of those (Kim, Dec 2026). On a production deployment, any *.vercel.app host gets one 308
// to the same path on ck9ps.com. Preview deployments keep working on their own URLs.
// Note: old deployments are frozen and never run this code; those need Vercel Deployment Protection.
export function proxy(req: NextRequest) {
  const host = (req.headers.get('host') || '').toLowerCase();
  if (process.env.VERCEL_ENV !== 'production' || !host.endsWith('.vercel.app')) return;
  let path = req.nextUrl.pathname;
  // the site uses trailingSlash: true and Next hands us the path without it; put it back for pages
  // (anything without a file extension) so /about/ lands on https://ck9ps.com/about/ in one hop
  if (!path.endsWith('/') && !/\.[a-z0-9]{2,5}$/i.test(path)) path += '/';
  // a plain Response: NextResponse.redirect re-normalises the Location and drops the slash again
  return new Response(null, { status: 308, headers: { Location: `https://ck9ps.com${path}${req.nextUrl.search}` } });
}

export const config = {
  // only requests on a *.vercel.app host run the proxy at all; ck9ps.com never does
  matcher: [{ source: '/:path*', has: [{ type: 'host', value: '(?<sub>.+)\\.vercel\\.app' }] }],
};
