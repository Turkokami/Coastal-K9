import type { Metadata, Viewport } from 'next';
import './fonts.css';
import '@fontsource/great-vibes/latin-400.css';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CredentialLogos from '@/components/CredentialLogos';
import MobileBar from '@/components/MobileBar';
import ProofStrip from '@/components/ProofStrip';
import Masthead from '@/components/Masthead';
import ClientEnhance from '@/components/ClientEnhance';
import Analytics from '@/components/Analytics';
import { SITE } from '@/lib/site';
import { Analytics as VercelAnalytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `Bed Bug & Rodent Specialists in Aiken, SC | ${SITE.name}`, template: `%s | ${SITE.name}` },
  description: 'Certified K9 bed bug and rodent detection in Aiken, North Augusta and the CSRA — detection before treatment, every time.',
  openGraph: { siteName: SITE.name, locale: 'en_US', type: 'website' },
  twitter: { card: 'summary_large_image' },
  formatDetection: { telephone: false },
  // Bing Webmaster Tools ownership check for https://ck9ps.com/. Keep it: removing it un-verifies the site.
  verification: { google: '94XMD3o6dod2dP1WMjE5Ecvdp_ILKQzHLLg6Y9e-mnk', other: { 'msvalidate.01': '0F8140562A6D5BF4A76F4EAEB70BC8BE' } },
};
export const viewport: Viewport = { themeColor: '#221f1a', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US">
      <head>
        {/* Headings use Poppins; preload the two latin files so headlines don't wait on font discovery (Assignment 002-H). */}
        <link rel="preload" href="/fonts/poppins-latin-700-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/poppins-latin-600-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <Masthead />
        <Header />
        <ProofStrip />
        <main id="main">{children}</main>
        <CredentialLogos />
        <Footer />
        <MobileBar />
        <ClientEnhance />
        <Analytics />
        {/* Vercel Web Analytics and Speed Insights: first-party, cookieless. */}
        <VercelAnalytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
