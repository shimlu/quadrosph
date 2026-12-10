import React from 'react';
import Link from 'next/link';
import { StudioMark } from '@/components/brand/StudioMark';
import { SHOWROOM } from '@/data/showroom';
import { buildWhatsAppUrl, getMessengerUrl } from '@/lib/messaging';

export function Footer() {
  const whatsappHref = buildWhatsAppUrl(
    'Hello, I would like to inquire about your solid hardwood pieces.'
  );
  const messengerHref = getMessengerUrl();

  return (
    <footer className="bg-basalt text-chalk border-t border-[var(--line-hairline-dark)]" data-theme="dark">
      <div className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12 py-16 sm:py-24">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3 text-chalk">
              <StudioMark size={28} />
              <span className="font-sans text-xs font-medium tracking-[0.14em] uppercase">
                Meridian Woodworks
              </span>
            </Link>
            <p className="type-body text-chalk-muted text-sm">
              Solid hardwood furniture and custom architectural joinery.
            </p>
            <div className="space-y-1 type-mono text-chalk-muted">
              <p>{SHOWROOM.address}</p>
              <p>{SHOWROOM.phones.join(' / ')}</p>
              <p>{SHOWROOM.hours}</p>
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h2 className="type-mono text-chalk-muted uppercase">Products</h2>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/products" className="nav-link-underline inline-block pb-0.5 text-chalk/85 hover:text-chalk transition-colors">All 16 Categories</Link></li>
              <li><Link href="/products/category/dining-tables" className="nav-link-underline inline-block pb-0.5 text-chalk/85 hover:text-chalk transition-colors">Dining Tables</Link></li>
              <li><Link href="/products/category/bed-frames" className="nav-link-underline inline-block pb-0.5 text-chalk/85 hover:text-chalk transition-colors">Bed Frames</Link></li>
              <li><Link href="/products/category/modular-cabinets" className="nav-link-underline inline-block pb-0.5 text-chalk/85 hover:text-chalk transition-colors">Modular Cabinets</Link></li>
              <li><Link href="/commission" className="nav-link-underline inline-block pb-0.5 text-chalk/85 hover:text-chalk transition-colors">Bespoke Commission</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h2 className="type-mono text-chalk-muted uppercase">Workshop</h2>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/materials" className="nav-link-underline inline-block pb-0.5 text-chalk/85 hover:text-chalk transition-colors">Materials Library</Link></li>
              <li><Link href="/spaces" className="nav-link-underline inline-block pb-0.5 text-chalk/85 hover:text-chalk transition-colors">Spaces</Link></li>
              <li><Link href="/designers" className="nav-link-underline inline-block pb-0.5 text-chalk/85 hover:text-chalk transition-colors">Workshop &amp; Makers</Link></li>
              <li><Link href="/showroom" className="nav-link-underline inline-block pb-0.5 text-chalk/85 hover:text-chalk transition-colors">Showroom</Link></li>
              <li><Link href="/contact" className="nav-link-underline inline-block pb-0.5 text-chalk/85 hover:text-chalk transition-colors">Direct Concierge</Link></li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <h2 className="type-mono text-chalk-muted uppercase">Direct Concierge</h2>
            <p className="text-sm text-chalk-muted">
              Speak directly with our workshop for slab availability, custom dimensions, and showroom visits.
            </p>
            <ul className="space-y-2.5 text-sm pt-1">
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-editorial inline-flex items-center gap-2 pb-1 text-chalk hover:text-narra-dark transition-colors"
                >
                  <span>WhatsApp ({SHOWROOM.phones[0]})</span>
                  <span className="link-arrow" aria-hidden="true">→</span>
                </a>
              </li>
              <li>
                <a
                  href={messengerHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-editorial inline-flex items-center gap-2 pb-1 text-chalk hover:text-narra-dark transition-colors"
                >
                  <span>Messenger</span>
                  <span className="link-arrow" aria-hidden="true">→</span>
                </a>
              </li>
              <li>
                <Link
                  href="/showroom#book"
                  className="link-editorial inline-flex items-center gap-2 pb-1 text-chalk-muted hover:text-chalk transition-colors"
                >
                  <span>Book a Visit</span>
                  <span className="link-arrow" aria-hidden="true">→</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-[var(--line-hairline-dark)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 type-mono text-chalk-muted">
          <p>© {new Date().getFullYear()} Meridian Woodworks.</p>
          <div className="flex items-center gap-6">
            <Link href="/contact" className="hover:text-chalk">
              Trade &amp; Architects
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
