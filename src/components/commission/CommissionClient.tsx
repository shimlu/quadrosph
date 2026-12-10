'use client';

import React, { useState } from 'react';
import { CATEGORIES } from '@/data/categories';
import { buildWhatsAppUrl, getMessengerUrl } from '@/lib/messaging';
import { Reveal, TextReveal, StaggerGroup, StaggerItem } from '@/components/ui/MotionPrimitives';

export function CommissionClient() {
  const [category, setCategory] = useState('dining-tables');
  const [timber, setTimber] = useState('Philippine Narra');
  const [dimensions, setDimensions] = useState('');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  const selectedCatName = CATEGORIES.find((c) => c.slug === category)?.name ?? category;

  const briefText = [
    'Hello, I would like to commission a bespoke piece:',
    `• Category: ${selectedCatName}`,
    `• Preferred Timber: ${timber}`,
    dimensions.trim() ? `• Target Dimensions: ${dimensions.trim()}` : null,
    notes.trim() ? `• Project Notes: ${notes.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappUrl = buildWhatsAppUrl(briefText);

  const handleMessenger = async () => {
    try {
      await navigator.clipboard.writeText(briefText);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      // clipboard optional
    }
    window.open(getMessengerUrl(), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12 pt-24 sm:pt-32 pb-28">
      <header className="max-w-3xl pb-12 border-b border-[var(--line-hairline)]">
        <Reveal immediate y={12}>
          <p className="type-mono text-ash uppercase mb-3">Bespoke Atelier</p>
        </Reveal>
        <h1 className="type-h2 text-timber mb-4">
          <TextReveal immediate delay={0.08}>Cut to your architecture.</TextReveal>
        </h1>
        <Reveal immediate delay={0.18} y={14}>
          <p className="type-body text-ash">
            Standard pieces are starting points. Our workshop fabricates custom slab lengths, floor-to-ceiling modular cabinetry, and solid-core doors to your floor plan.
          </p>
        </Reveal>
      </header>

      {/* 3-Step Process */}
      <StaggerGroup className="py-12 border-b border-[var(--line-hairline)] grid grid-cols-1 md:grid-cols-3 gap-8">
        <StaggerItem className="space-y-2">
          <span className="type-mono text-narra">PHASE I</span>
          <h2 className="type-card text-timber">Brief & Timber Selection</h2>
          <p className="text-sm text-ash leading-relaxed">
            Share room dimensions, seating capacity, or wall elevations. Select Narra slabs or seasoned Mahogany boards in person or via video walkthrough.
          </p>
        </StaggerItem>
        <StaggerItem className="space-y-2">
          <span className="type-mono text-narra">PHASE II</span>
          <h2 className="type-card text-timber">Shop Drawings & Joinery</h2>
          <p className="text-sm text-ash leading-relaxed">
            Our millwork team confirms clearances, hardware, and finish samples before cutting timber.
          </p>
        </StaggerItem>
        <StaggerItem className="space-y-2">
          <span className="type-mono text-narra">PHASE III</span>
          <h2 className="type-card text-timber">Finishing & Installation</h2>
          <p className="text-sm text-ash leading-relaxed">
            Hand-sanded, oil-rubbed, and delivered directly for residential or site installation.
          </p>
        </StaggerItem>
      </StaggerGroup>

      {/* Client-side Bespoke Brief Composer (WhatsApp + Messenger, zero API) */}
      <section className="pt-14 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-4">
          <h2 className="type-h2 text-timber">Compose a bespoke brief.</h2>
          <p className="type-body text-ash">
            Prepare your dimensions and timber preference below, then send directly to our workshop on WhatsApp or Facebook Messenger.
          </p>
        </div>

        <div className="lg:col-span-7 space-y-6 bg-limestone-soft/60 border border-[var(--line-hairline)] p-6 sm:p-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="comm-cat" className="block type-mono text-ash uppercase">
                Category (16)
              </label>
              <select
                id="comm-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full min-h-[48px] border border-[var(--line-hairline)] bg-limestone px-3 text-base text-timber focus:border-narra focus:outline-none"
              >
                {CATEGORIES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="comm-timber" className="block type-mono text-ash uppercase">
                Preferred Timber
              </label>
              <select
                id="comm-timber"
                value={timber}
                onChange={(e) => setTimber(e.target.value)}
                className="w-full min-h-[48px] border border-[var(--line-hairline)] bg-limestone px-3 text-base text-timber focus:border-narra focus:outline-none"
              >
                <option value="Solid Hardwood (Amber)">Solid Hardwood (Amber)</option>
                <option value="Seasoned Hardwood (Roast)">Seasoned Hardwood (Roast)</option>
                <option value="Open to workshop recommendation">Open to recommendation</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="comm-dim" className="block type-mono text-ash uppercase">
              Approximate Dimensions (W × D × H)
            </label>
            <input
              id="comm-dim"
              type="text"
              value={dimensions}
              onChange={(e) => setDimensions(e.target.value)}
              placeholder="e.g. 280 × 110 × 76 cm (10-seater) or 360 cm wall"
              className="w-full min-h-[48px] border border-[var(--line-hairline)] bg-limestone px-3 text-base text-timber placeholder:text-ash/60 focus:border-narra focus:outline-none"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="comm-notes" className="block type-mono text-ash uppercase">
              Project Notes & Location (Optional)
            </label>
            <textarea
              id="comm-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="City/Province, target move-in date, or architectural requirements"
              className="w-full border border-[var(--line-hairline)] bg-limestone p-3 text-base text-timber placeholder:text-ash/60 focus:border-narra focus:outline-none"
            />
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary flex-1 inline-flex min-h-[52px] items-center justify-center px-6 type-label"
            >
              Send Brief via WhatsApp
            </a>
            <button
              type="button"
              onClick={handleMessenger}
              className="btn-outline flex-1 inline-flex min-h-[52px] items-center justify-center border border-timber px-6 type-label text-timber cursor-pointer"
            >
              {copied ? 'Brief Copied — Opening Messenger' : 'Copy & Open Messenger'}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

