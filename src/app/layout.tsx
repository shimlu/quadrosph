import type { Metadata } from 'next';
import { Michroma, Poppins, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider';
import { QuoteProvider } from '@/components/providers/QuoteProvider';
import { PageTransitionProvider } from '@/components/motion/PageTransitionProvider';
import { QuoteDrawer } from '@/components/quote/QuoteDrawer';
import { SmartHeader } from '@/components/layout/SmartHeader';
import { MobileThumbNav } from '@/components/layout/MobileThumbNav';
import { Footer } from '@/components/layout/Footer';
import { SiteFooterWrapper } from '@/components/layout/SiteFooterWrapper';
import { BRAND } from '@/data/brand';

const michroma = Michroma({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-michroma',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-poppins',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const envSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const metadata: Metadata = {
  ...(envSiteUrl ? { metadataBase: new URL(envSiteUrl) } : {}),
  title: {
    default: 'QUADROS | Custom Furniture & Woodworks Philippines',
    template: '%s | QUADROS',
  },
  description:
    'Made-to-order custom furniture. Solid-wood furniture, live-edge tables, doors & jambs, upholstery, and modular cabinets — passion crafted, precision carved.',
};

const businessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FurnitureStore',
  name: `${BRAND.wordmark} — ${BRAND.descriptor}`,
  description: `${BRAND.positioning} ${BRAND.tagline}`,
  telephone: BRAND.phone,
  email: BRAND.email,
  sameAs: [BRAND.facebookUrl, BRAND.instagramUrl, BRAND.tiktokUrl],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${michroma.variable} ${poppins.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-mist text-ink font-sans selection:bg-grain selection:text-paper">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }}
        />
        <SmoothScrollProvider>
          <QuoteProvider>
            <PageTransitionProvider>
              <SmartHeader />
              <main className="flex-1">{children}</main>
              <SiteFooterWrapper>
                <Footer />
              </SiteFooterWrapper>
              <MobileThumbNav />
              <QuoteDrawer />
            </PageTransitionProvider>
          </QuoteProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
