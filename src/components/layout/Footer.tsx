'use client';

import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Mail, Phone } from 'lucide-react';
import { BRAND, SERVICES } from '@/data/brand';
import { QuadrosWordmark } from '@/components/brand/QuadrosWordmark';
import {
  FacebookIcon,
  InstagramIcon,
  MessengerIcon,
  TikTokIcon,
  ViberIcon,
} from '@/components/brand/SocialIcons';
import { TransitionLink } from '@/components/motion/TransitionLink';

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const shouldReduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  });

  const wordmarkClip = useTransform(
    scrollYProgress,
    [0.25, 0.92],
    ['inset(100% 0% 0% 0%)', 'inset(0% 0% 0% 0%)']
  );

  return (
    <footer
      ref={footerRef}
      data-theme="dark"
      className="relative overflow-hidden bg-black-q text-paper border-t border-[var(--q-line-dark)]"
    >
      <div className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12 pt-16 sm:pt-24 pb-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-5">
            <TransitionLink href="/" className="inline-block">
              <QuadrosWordmark theme="dark" markSize={34} />
            </TransitionLink>

            <p className="type-body text-paper text-sm font-medium">
              &ldquo;{BRAND.tagline}&rdquo;
            </p>
            <p className="text-sm text-ash-q leading-relaxed max-w-[34ch]">
              {BRAND.positioning}
            </p>

            <dl className="space-y-1.5 pt-2 type-mono text-ash-q text-xs">
              <div>
                <dt className="sr-only">Workshop Address</dt>
                <dd>{BRAND.address}</dd>
              </div>
              <div>
                <dt className="sr-only">Workshop Hours</dt>
                <dd>{BRAND.hours}</dd>
              </div>
            </dl>
          </div>

          {/* 7 Official Services */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="type-eyebrow text-[10px] text-ash-q">Services</h2>
            <ul className="space-y-2 text-sm">
              {SERVICES.map((svc) => (
                <li key={svc.slug}>
                  <TransitionLink
                    href={svc.href}
                    className="nav-link-underline inline-flex items-center gap-2 pb-0.5 text-paper/85 hover:text-paper transition-colors"
                  >
                    <span className="type-mono text-[11px] text-grain-light">{svc.index}</span>
                    <span>{svc.title}</span>
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Site Navigation */}
          <div className="md:col-span-2 space-y-3">
            <h2 className="type-eyebrow text-[10px] text-ash-q">Explore</h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <TransitionLink
                  href="/products"
                  className="nav-link-underline inline-block pb-0.5 text-paper/85 hover:text-paper"
                >
                  Furniture
                </TransitionLink>
              </li>
              <li>
                <TransitionLink
                  href="/spaces"
                  className="nav-link-underline inline-block pb-0.5 text-paper/85 hover:text-paper"
                >
                  Projects
                </TransitionLink>
              </li>
              <li>
                <TransitionLink
                  href="/materials"
                  className="nav-link-underline inline-block pb-0.5 text-paper/85 hover:text-paper"
                >
                  Woods &amp; Finishes
                </TransitionLink>
              </li>
              <li>
                <TransitionLink
                  href="/commission"
                  className="nav-link-underline inline-block pb-0.5 text-paper/85 hover:text-paper"
                >
                  Custom Order
                </TransitionLink>
              </li>
              <li>
                <TransitionLink
                  href="/about"
                  className="nav-link-underline inline-block pb-0.5 text-paper/85 hover:text-paper"
                >
                  The Workshop
                </TransitionLink>
              </li>
              <li>
                <TransitionLink
                  href="/showroom"
                  className="nav-link-underline inline-block pb-0.5 text-paper/85 hover:text-paper"
                >
                  Visit &amp; Contact
                </TransitionLink>
              </li>
            </ul>
          </div>

          {/* All Verified Channels */}
          <div className="md:col-span-3 space-y-4">
            <h2 className="type-eyebrow text-[10px] text-ash-q">Message Us</h2>
            <p className="text-sm text-ash-q">
              {BRAND.primaryCta}. Message us, libre ang consult.
            </p>

            <ul className="space-y-2.5 text-sm pt-1">
              <li>
                <a
                  href={BRAND.messengerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-editorial inline-flex items-center gap-2.5 pb-1 text-paper hover:text-grain-light transition-colors"
                >
                  <MessengerIcon className="h-4 w-4 text-grain-light" />
                  <span>Messenger (m.me/quadros.ph)</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.viberUrl}
                  className="link-editorial inline-flex items-center gap-2.5 pb-1 text-paper/85 hover:text-paper transition-colors"
                >
                  <ViberIcon className="h-4 w-4" />
                  <span>Viber ({BRAND.phone})</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.phoneHref}
                  className="link-editorial inline-flex items-center gap-2.5 pb-1 text-paper/85 hover:text-paper transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call {BRAND.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="link-editorial inline-flex items-center gap-2.5 pb-1 text-paper/85 hover:text-paper transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  <span>{BRAND.email}</span>
                </a>
              </li>
              <li className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={BRAND.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="QUADROS on Facebook"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[var(--q-line-dark)] text-paper hover:border-grain-light hover:text-grain-light transition-colors"
                >
                  <FacebookIcon className="h-4 w-4" />
                </a>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="QUADROS on Instagram (@quadros_ph)"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[var(--q-line-dark)] text-paper hover:border-grain-light hover:text-grain-light transition-colors"
                >
                  <InstagramIcon className="h-4 w-4" />
                </a>
                <a
                  href={BRAND.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="QUADROS on TikTok (@quadros_ph)"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[var(--q-line-dark)] text-paper hover:border-grain-light hover:text-grain-light transition-colors"
                >
                  <TikTokIcon className="h-4 w-4" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-[var(--q-line-dark)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 type-mono text-ash-q">
          <p>
            © {new Date().getFullYear()} {BRAND.wordmark} {BRAND.descriptor}.
          </p>
          <div className="flex items-center gap-6">
            <TransitionLink href="/contact" className="hover:text-paper transition-colors">
              Free Consult &amp; Quote
            </TransitionLink>
          </div>
        </div>
      </div>

      {/* Oversized cropped QUADROS wordmark revealed by scroll mask */}
      <div className="overflow-hidden border-t border-[var(--q-line-dark)]/50 pt-4 sm:pt-6">
        <motion.div
          style={shouldReduce ? undefined : { clipPath: wordmarkClip }}
          className="mx-auto max-w-[1560px] px-2 sm:px-8 select-none"
          aria-hidden="true"
        >
          <p className="font-display text-center text-[13vw] sm:text-[11.5vw] lg:text-[10.5vw] leading-[0.82] tracking-[0.14em] text-charcoal uppercase translate-y-[14%]">
            QUADROS
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
