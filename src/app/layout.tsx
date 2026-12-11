import type { Metadata } from 'next';
import './globals.css';
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider';
import { QuoteProvider } from '@/components/providers/QuoteProvider';
import { QuoteDrawer } from '@/components/quote/QuoteDrawer';
import { SmartHeader } from '@/components/layout/SmartHeader';
import { MobileThumbNav } from '@/components/layout/MobileThumbNav';
import { Footer } from '@/components/layout/Footer';
import { SiteFooterWrapper } from '@/components/layout/SiteFooterWrapper';

export const metadata: Metadata = {
  title: {
    default: 'Meridian Woodworks | Solid Hardwood Furniture & Joinery',
    template: '%s | Meridian Woodworks',
  },
  description:
    'Architectural solid-wood furniture, single-slab dining tables, and custom modular cabinetry.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Newsreader:ital,opsz,wght@0,6..72,300;0,6..72,400;1,6..72,300&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-limestone text-timber selection:bg-narra selection:text-chalk">
        <SmoothScrollProvider>
          <QuoteProvider>
            <SmartHeader />
            <main className="flex-1">{children}</main>
            <SiteFooterWrapper>
              <Footer />
            </SiteFooterWrapper>
            <MobileThumbNav />
            <QuoteDrawer />
          </QuoteProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
