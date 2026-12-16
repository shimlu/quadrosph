'use client';

import React from 'react';
import { CRAFT_VALUES } from '@/data/brand';
import { Diamond } from '@/components/ui/Diamond';
import { StaggerGroup, StaggerItem, Reveal } from '@/components/ui/MotionPrimitives';

export function CraftValuesBand() {
  return (
    <section
      data-theme="dark"
      className="bg-black-q text-paper q-section-cut-top py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12 space-y-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[var(--q-line-dark)]">
          <div className="space-y-3">
            <Reveal y={10}>
              <p className="type-eyebrow text-grain-light">Workshop Standard</p>
            </Reveal>
            <h2 className="type-h2 text-paper">
              Passion crafted, precision carved.
            </h2>
          </div>
          <p className="type-body text-ash-q text-sm md:text-base max-w-[38ch]">
            Every dining slab, bunk frame, door leaf, and sofa carcass leaves our floor built to your
            measurements.
          </p>
        </div>

        <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
          {CRAFT_VALUES.map((val) => (
            <StaggerItem
              key={val.index}
              className="border border-[var(--q-line-dark)] bg-graphite p-7 sm:p-8 space-y-6"
            >
              <div className="h-14 w-14">
                <Diamond bevel className="h-full w-full">
                  <div className="h-full w-full bg-charcoal text-paper flex items-center justify-center">
                    <span className="font-display text-xs tracking-[0.16em] text-grain-light">
                      {val.index}
                    </span>
                  </div>
                </Diamond>
              </div>

              <div className="space-y-2.5">
                <h3 className="type-card text-xl text-paper">{val.title}</h3>
                <p className="text-sm text-ash-q leading-relaxed">{val.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
