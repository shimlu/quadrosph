'use client';

import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Mail, Phone } from 'lucide-react';
import { BRAND } from '@/data/brand';
import {
  InstagramIcon,
  MessengerIcon,
  TikTokIcon,
  ViberIcon,
} from '@/components/brand/SocialIcons';
import { Magnetic } from '@/components/motion/Magnetic';
import { Reveal } from '@/components/ui/MotionPrimitives';

export function FinalCtaBand() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const bgX = useTransform(scrollYProgress, [0, 1], ['-8%', '6%']);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-mist text-ink py-24 sm:py-36"
    >
      {/* Giant outlined QUADROS parallax backdrop */}
      <motion.div
        aria-hidden="true"
        style={shouldReduce ? undefined : { x: bgX }}
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none whitespace-nowrap"
      >
        <p
          className="font-display text-[17vw] leading-none tracking-[0.14em] uppercase text-transparent"
          style={{
            WebkitTextStroke: '1.5px rgba(17, 17, 17, 0.08)',
          }}
        >
          QUADROS · QUADROS
        </p>
      </motion.div>

      <div className="relative z-10 mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12">
        <div className="max-w-3xl space-y-6">
          <Reveal y={12}>
            <p className="type-eyebrow text-grain">Let&apos;s build yours</p>
          </Reveal>
          <Reveal delay={0.08} y={16}>
            <h2 className="type-hero text-ink">
              Got a space?
              <br />
              Let&apos;s build for it.
            </h2>
          </Reveal>
          <Reveal delay={0.14} y={12}>
            <p className="type-body text-ink-muted">
              DM us for a free consult &amp; quote. Send your measurements, room photo, or inspiration
              — message us, libre ang consult.
            </p>
          </Reveal>

          <div className="pt-4 flex flex-wrap items-center gap-3 sm:gap-4">
            <Magnetic>
              <a
                href={BRAND.messengerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex min-h-[52px] items-center justify-center gap-2.5 px-7 type-label"
              >
                <MessengerIcon className="h-4 w-4" />
                <span>DM on Messenger</span>
              </a>
            </Magnetic>

            <Magnetic>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline inline-flex min-h-[50px] items-center justify-center gap-2 border border-black-q bg-paper px-5 type-label text-ink"
              >
                <InstagramIcon className="h-4 w-4" />
                <span>Instagram</span>
              </a>
            </Magnetic>

            <Magnetic>
              <a
                href={BRAND.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline inline-flex min-h-[50px] items-center justify-center gap-2 border border-black-q bg-paper px-5 type-label text-ink"
              >
                <TikTokIcon className="h-4 w-4" />
                <span>TikTok</span>
              </a>
            </Magnetic>

            <Magnetic>
              <a
                href={BRAND.viberUrl}
                className="btn-outline inline-flex min-h-[50px] items-center justify-center gap-2 border border-black-q bg-paper px-5 type-label text-ink"
              >
                <ViberIcon className="h-4 w-4" />
                <span>Viber</span>
              </a>
            </Magnetic>

            <Magnetic>
              <a
                href={BRAND.phoneHref}
                className="btn-outline inline-flex min-h-[50px] items-center justify-center gap-2 border border-black-q bg-paper px-5 type-label text-ink"
              >
                <Phone className="h-4 w-4" />
                <span>{BRAND.phone}</span>
              </a>
            </Magnetic>

            <Magnetic>
              <a
                href={`mailto:${BRAND.email}`}
                className="btn-outline inline-flex min-h-[50px] items-center justify-center gap-2 border border-black-q bg-paper px-5 type-label text-ink"
              >
                <Mail className="h-4 w-4" />
                <span>Email</span>
              </a>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}
