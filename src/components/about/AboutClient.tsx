'use client';

import React from 'react';
import { BRAND, CRAFT_VALUES, SERVICES } from '@/data/brand';
import { PreviewImage } from '@/components/ui/PreviewImage';
import { OpenFrameDatum } from '@/components/ui/OpenFrameDatum';
import { Diamond } from '@/components/ui/Diamond';
import { TransitionLink } from '@/components/motion/TransitionLink';
import { MessengerIcon } from '@/components/brand/SocialIcons';
import { Reveal, TextReveal, StaggerGroup, StaggerItem } from '@/components/ui/MotionPrimitives';

export function AboutClient() {
  return (
    <div>
      {/* Dark Hero Story Band */}
      <section
        data-theme="dark"
        className="relative overflow-hidden bg-black-q text-paper pt-28 sm:pt-36 pb-20 sm:pb-28 q-section-cut-bottom"
      >
        <div
          className="pointer-events-none absolute inset-0 q-diamond-pattern opacity-40"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-6">
            <Reveal immediate y={12}>
              <p className="type-eyebrow text-grain-light">The Workshop</p>
            </Reveal>
            <h1 className="type-hero text-paper">
              <TextReveal immediate delay={0.08}>
                Passion crafted, precision carved.
              </TextReveal>
            </h1>
            <Reveal immediate delay={0.16} y={14}>
              <p className="type-body text-ash-q">
                Quadros is a Philippine woodworks and custom furniture workshop built around honest
                joinery and made-to-order sizing. Instead of forcing rooms to fit off-the-shelf
                catalog boxes, we build directly to your walls, doors, and floor plan.
              </p>
            </Reveal>
            <Reveal immediate delay={0.22} y={12}>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={BRAND.messengerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-light inline-flex min-h-[48px] items-center justify-center gap-2 px-6 type-label"
                >
                  <MessengerIcon className="h-4 w-4" />
                  <span>{BRAND.primaryCta}</span>
                </a>
                <TransitionLink
                  href="/commission"
                  className="link-editorial type-label text-paper hover:text-grain-light"
                >
                  Start a custom brief →
                </TransitionLink>
              </div>
            </Reveal>
          </div>

          {/* Crew shirt behind-the-scenes moment */}
          <div className="lg:col-span-6">
            <OpenFrameDatum
              theme="dark"
              dimensionsLabel="THE CREW"
              finishLabel="QUADROS WOODWORKS · PH"
            >
              <div className="relative aspect-[4/4] max-h-[520px] w-full overflow-hidden border-[3px] border-paper/20 bg-charcoal">
                <PreviewImage
                  src="/images/quadros/brand/workshop-crew.jpg"
                  alt="Quadros craftsman wearing the official QUADROS Woodworks & Custom Furniture workshop shirt"
                  cropMode="clean"
                  objectPosition="55% 65%"
                  priority
                  sizes="(max-width: 1024px) 100vw, 48vw"
                />
              </div>
            </OpenFrameDatum>
          </div>
        </div>
      </section>

      {/* Craft Values */}
      <section className="bg-mist text-ink py-20 sm:py-28 border-b border-[var(--q-line)]">
        <div className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="type-eyebrow text-grain">How We Work</p>
            <h2 className="type-h2 text-ink">Every cut starts with a conversation.</h2>
          </div>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CRAFT_VALUES.map((val) => (
              <StaggerItem
                key={val.index}
                className="border-[3px] border-black-q bg-paper p-7 space-y-5"
              >
                <div className="h-12 w-12">
                  <Diamond bevel className="h-full w-full">
                    <div className="h-full w-full bg-black-q text-paper flex items-center justify-center">
                      <span className="font-display text-xs">{val.index}</span>
                    </div>
                  </Diamond>
                </div>
                <h3 className="type-card text-ink">{val.title}</h3>
                <p className="text-sm text-ink-muted leading-relaxed">{val.description}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Workshop In-Progress Frames + 7 Services */}
      <section className="bg-paper text-ink py-20 sm:py-28">
        <div className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="relative aspect-[4/5] w-full overflow-hidden border-[3px] border-black-q bg-charcoal">
                <PreviewImage
                  src="/images/quadros/dining-sets/raw-live-edge-slab-table-workshop.jpg"
                  alt="Live-edge solid slab table on trestle legs on the workshop floor"
                  sizes="(max-width: 640px) 100vw, 30vw"
                />
              </div>
              <p className="type-mono text-ink-muted text-xs">
                LIVE-EDGE SLAB ASSEMBLY · WORKSHOP FLOOR
              </p>
            </div>
            <div className="space-y-3">
              <div className="relative aspect-[4/5] w-full overflow-hidden border-[3px] border-black-q bg-charcoal">
                <PreviewImage
                  src="/images/quadros/upholstery/custom-sofa-hardwood-frame-workshop.jpg"
                  alt="Curved solid-wood sofa frame constructed prior to upholstery"
                  sizes="(max-width: 640px) 100vw, 30vw"
                />
              </div>
              <p className="type-mono text-ink-muted text-xs">
                SOLID HARDWOOD CARCASS · BEFORE UPHOLSTERY
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <p className="type-eyebrow text-grain">What We Build</p>
            <h2 className="type-h2 text-ink">Seven full workshop trades.</h2>
            <p className="type-body text-ink-muted text-sm">
              From single-slab dining sets and bunk beds to custom cabinetry and architectural door
              jambs, everything is quoted and built to your room.
            </p>
            <ul className="divide-y divide-[var(--q-line)] border-y border-[var(--q-line)]">
              {SERVICES.map((svc) => (
                <li key={svc.slug}>
                  <TransitionLink
                    href={svc.href}
                    className="flex items-center justify-between py-3 text-sm font-medium text-ink hover:text-grain transition-colors"
                  >
                    <span className="flex items-center gap-3">
                      <span className="type-mono text-grain">{svc.index}</span>
                      <span>{svc.title}</span>
                    </span>
                    <span aria-hidden="true">→</span>
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
