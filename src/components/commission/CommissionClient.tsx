'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Copy, Mail } from 'lucide-react';
import { CATEGORIES } from '@/data/categories';
import { SERVICES } from '@/data/brand';
import { Diamond } from '@/components/ui/Diamond';
import { MessengerIcon, ViberIcon } from '@/components/brand/SocialIcons';
import {
  buildEmailUrl,
  copyAndOpenMessenger,
  getViberUrl,
} from '@/lib/messaging';
import { EASE_SETTLE, Reveal, TextReveal } from '@/components/ui/MotionPrimitives';

const STEPS = [
  { id: 1, label: 'What do you need?' },
  { id: 2, label: 'Space & size' },
  { id: 3, label: 'Wood & finish' },
  { id: 4, label: 'Photos & notes' },
  { id: 5, label: 'Review & send' },
] as const;

const FINISH_OPTIONS = [
  'Acacia / Monkeypod Live Edge Slab',
  'Warm Walnut Hardwood Tone',
  'Deep Espresso Dark Stain',
  'Natural Blonde Panel Finish',
  'Upholstery (Velvet / Bouclé / Weave)',
  'Modular Laminate / Cabinet Finish',
  'Open to workshop recommendation',
];

export function CommissionClient() {
  const shouldReduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);

  const [serviceChoice, setServiceChoice] = useState<string>('Custom Furniture');
  const [categoryChoice, setCategoryChoice] = useState<string>('dining-sets');
  const [roomType, setRoomType] = useState('Dining Area');
  const [dimensions, setDimensions] = useState('');
  const [location, setLocation] = useState('');
  const [finishPref, setFinishPref] = useState(FINISH_OPTIONS[0]);
  const [referenceLink, setReferenceLink] = useState('');
  const [notes, setNotes] = useState('');
  const [copiedMode, setCopiedMode] = useState<'none' | 'copy' | 'messenger'>('none');

  const selectedCatName =
    CATEGORIES.find((c) => c.slug === categoryChoice)?.name ?? categoryChoice;

  const briefText = [
    'Hi QUADROS! Here is my custom order / free consult brief:',
    `• Service: ${serviceChoice}`,
    `• Category: ${selectedCatName}`,
    `• Space: ${roomType}${location.trim() ? ` (${location.trim()})` : ''}`,
    dimensions.trim()
      ? `• Target Size: ${dimensions.trim()}`
      : '• Target Size: Open / need measurement advice',
    `• Wood / Finish Preference: ${finishPref}`,
    referenceLink.trim() ? `• Peg / Photo Reference: ${referenceLink.trim()}` : null,
    notes.trim() ? `• Notes: ${notes.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const emailHref = buildEmailUrl(
    `QUADROS Custom Order Brief — ${selectedCatName}`,
    briefText
  );

  const goStep = (next: number) => {
    const clamped = Math.max(0, Math.min(STEPS.length - 1, next));
    setDirection(clamped > step ? 1 : -1);
    setStep(clamped);
  };

  const handleMessenger = async () => {
    const ok = await copyAndOpenMessenger(briefText);
    if (ok) {
      setCopiedMode('messenger');
      setTimeout(() => setCopiedMode('none'), 3500);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(briefText);
      setCopiedMode('copy');
      setTimeout(() => setCopiedMode('none'), 2500);
    } catch {
      // clipboard unavailable
    }
  };

  return (
    <div className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12 pt-24 sm:pt-32 pb-28">
      <header className="max-w-3xl pb-12 border-b border-[var(--q-line)]">
        <Reveal immediate y={12}>
          <p className="type-eyebrow text-grain mb-3">Custom Order · Free Consult &amp; Quote</p>
        </Reveal>
        <h1 className="type-h2 text-ink mb-4">
          <TextReveal immediate delay={0.08}>
            Built to your space, your size, your style.
          </TextReveal>
        </h1>
        <Reveal immediate delay={0.14} y={14}>
          <p className="type-body text-ink-muted">
            Tell us what you&apos;re planning in 5 quick steps. We&apos;ll organize your brief so
            you can paste and send straight to Messenger or email. Message us, libre ang consult.
          </p>
        </Reveal>
      </header>

      <div className="pt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left 4 Cols: Progress Diamond + Step Index */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="flex items-center gap-4 border-[3px] border-black-q bg-paper p-5">
            <div className="h-14 w-14 shrink-0">
              <Diamond bevel className="h-full w-full">
                <div className="h-full w-full bg-black-q text-paper flex items-center justify-center">
                  <span className="font-display text-xs">0{step + 1}</span>
                </div>
              </Diamond>
            </div>
            <div>
              <p className="type-mono text-grain">STEP 0{step + 1} OF 05</p>
              <p className="type-card text-ink">{STEPS[step].label}</p>
            </div>
          </div>

          <ol className="space-y-2">
            {STEPS.map((s, idx) => {
              const current = idx === step;
              const done = idx < step;
              return (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => goStep(idx)}
                    className={`w-full min-h-[46px] flex items-center justify-between px-4 border text-left transition-colors cursor-pointer ${
                      current
                        ? 'border-black-q bg-black-q text-paper'
                        : done
                          ? 'border-[var(--q-line)] bg-paper text-ink hover:border-black-q'
                          : 'border-[var(--q-line)] bg-mist text-ink-muted hover:text-ink'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="type-mono text-xs">0{s.id}</span>
                      <span className="type-label">{s.label}</span>
                    </span>
                    {done && <Check className="h-4 w-4 text-grain" />}
                  </button>
                </li>
              );
            })}
          </ol>
        </aside>

        {/* Right 8 Cols: Horizontal Sliding Step Card */}
        <div className="lg:col-span-8 border-[3px] border-black-q bg-paper p-6 sm:p-10 overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={step}
              custom={direction}
              initial={
                shouldReduce
                  ? false
                  : { opacity: 0, x: direction > 0 ? 36 : -36 }
              }
              animate={{ opacity: 1, x: 0 }}
              exit={
                shouldReduce
                  ? { opacity: 0 }
                  : { opacity: 0, x: direction > 0 ? -36 : 36 }
              }
              transition={{ duration: 0.28, ease: EASE_SETTLE }}
              className="space-y-6 min-h-[290px]"
            >
              {step === 0 && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <p className="type-mono text-grain uppercase">01 · What do you need?</p>
                    <h2 className="type-card text-xl text-ink">
                      Pick a service and furniture category.
                    </h2>
                  </div>

                  <div className="space-y-2">
                    <span className="block type-mono text-ink-muted uppercase">Service Type</span>
                    <div className="flex flex-wrap gap-2">
                      {SERVICES.map((svc) => {
                        const active = serviceChoice === svc.title;
                        return (
                          <button
                            key={svc.slug}
                            type="button"
                            onClick={() => {
                              setServiceChoice(svc.title);
                              setCategoryChoice(svc.categorySlug);
                            }}
                            className={`min-h-[42px] px-3.5 type-label border transition-colors cursor-pointer ${
                              active
                                ? 'bg-black-q text-paper border-black-q'
                                : 'border-[var(--q-line)] bg-mist text-ink-muted hover:text-ink'
                            }`}
                          >
                            {svc.title}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="comm-cat" className="block type-mono text-ink-muted uppercase">
                      Furniture / Millwork Category
                    </label>
                    <select
                      id="comm-cat"
                      value={categoryChoice}
                      onChange={(e) => setCategoryChoice(e.target.value)}
                      className="w-full min-h-[48px] border border-[var(--q-line)] bg-mist px-3 text-base text-ink focus:border-grain focus:outline-none"
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c.slug} value={c.slug}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {step === 1 && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <p className="type-mono text-grain uppercase">02 · Space &amp; size</p>
                    <h2 className="type-card text-xl text-ink">
                      Where is it going, and roughly how big?
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label htmlFor="comm-room" className="block type-mono text-ink-muted uppercase">
                        Room / Space Type
                      </label>
                      <select
                        id="comm-room"
                        value={roomType}
                        onChange={(e) => setRoomType(e.target.value)}
                        className="w-full min-h-[48px] border border-[var(--q-line)] bg-mist px-3 text-base text-ink focus:border-grain focus:outline-none"
                      >
                        <option>Dining Area</option>
                        <option>Living Room</option>
                        <option>Bedroom / Bunk Room</option>
                        <option>Kitchen / Wardrobe Wall</option>
                        <option>Main Entry / Storefront</option>
                        <option>Commercial Lounge / Retail</option>
                        <option>Full Home / Condo Fit-out</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="comm-loc" className="block type-mono text-ink-muted uppercase">
                        City / Province (for delivery)
                      </label>
                      <input
                        id="comm-loc"
                        type="text"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="e.g. Quezon City, Pampanga, Cavite"
                        className="w-full min-h-[48px] border border-[var(--q-line)] bg-mist px-3 text-base text-ink placeholder:text-ink-muted/60 focus:border-grain focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="comm-dim" className="block type-mono text-ink-muted uppercase">
                      Target Dimensions or Seating Count
                    </label>
                    <input
                      id="comm-dim"
                      type="text"
                      value={dimensions}
                      onChange={(e) => setDimensions(e.target.value)}
                      placeholder="e.g. 8-seater table (240 × 100 cm), Queen platform bed, or 90×210 cm door"
                      className="w-full min-h-[48px] border border-[var(--q-line)] bg-mist px-3 text-base text-ink placeholder:text-ink-muted/60 focus:border-grain focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <p className="type-mono text-grain uppercase">03 · Wood &amp; finish</p>
                    <h2 className="type-card text-xl text-ink">
                      Choose a look or ask our carpenters for advice.
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {FINISH_OPTIONS.map((option) => {
                      const active = finishPref === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setFinishPref(option)}
                          className={`min-h-[48px] px-4 py-3 border text-left text-sm font-medium transition-colors cursor-pointer ${
                            active
                              ? 'border-black-q bg-black-q text-paper'
                              : 'border-[var(--q-line)] bg-mist text-ink hover:border-black-q'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <p className="type-mono text-grain uppercase">04 · Photos &amp; notes</p>
                    <h2 className="type-card text-xl text-ink">
                      Share a peg link or any extra details.
                    </h2>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="comm-ref" className="block type-mono text-ink-muted uppercase">
                      Inspiration / Photo Link (Optional — or attach photos directly in Messenger)
                    </label>
                    <input
                      id="comm-ref"
                      type="text"
                      value={referenceLink}
                      onChange={(e) => setReferenceLink(e.target.value)}
                      placeholder="Paste link or describe the peg you want to send in chat"
                      className="w-full min-h-[48px] border border-[var(--q-line)] bg-mist px-3 text-base text-ink placeholder:text-ink-muted/60 focus:border-grain focus:outline-none"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="comm-notes" className="block type-mono text-ink-muted uppercase">
                      Project Notes / Target Timeline (Optional)
                    </label>
                    <textarea
                      id="comm-notes"
                      rows={4}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Tell us about stairs/elevator access, target move-in date, or budget range."
                      className="w-full border border-[var(--q-line)] bg-mist p-3 text-base text-ink placeholder:text-ink-muted/60 focus:border-grain focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <p className="type-mono text-grain uppercase">05 · Review &amp; send</p>
                    <h2 className="type-card text-xl text-ink">
                      Ready to message our workshop.
                    </h2>
                  </div>

                  <pre className="whitespace-pre-wrap border border-[var(--q-line)] bg-mist p-4 type-mono text-xs text-ink leading-relaxed">
                    {briefText}
                  </pre>

                  <div className="space-y-3 pt-1">
                    <button
                      type="button"
                      onClick={handleMessenger}
                      className="btn-primary flex w-full min-h-[52px] items-center justify-center gap-2.5 type-label cursor-pointer"
                    >
                      <MessengerIcon className="h-4 w-4" />
                      <span>
                        {copiedMode === 'messenger'
                          ? 'Brief Copied — Paste in Messenger!'
                          : 'Copy Brief & Open Messenger'}
                      </span>
                    </button>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="btn-outline inline-flex min-h-[46px] items-center justify-center gap-2 border border-black-q px-4 type-label text-ink cursor-pointer"
                      >
                        {copiedMode === 'copy' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                        <span>{copiedMode === 'copy' ? 'Copied' : 'Copy Text'}</span>
                      </button>

                      <a
                        href={emailHref}
                        className="btn-outline inline-flex min-h-[46px] items-center justify-center gap-2 border border-black-q px-4 type-label text-ink"
                      >
                        <Mail className="h-4 w-4" />
                        <span>Send via Email</span>
                      </a>

                      <a
                        href={getViberUrl()}
                        className="btn-outline inline-flex min-h-[46px] items-center justify-center gap-2 border border-black-q px-4 type-label text-ink"
                      >
                        <ViberIcon className="h-4 w-4" />
                        <span>Open Viber</span>
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Step Navigation Controls */}
          <div className="mt-8 pt-6 border-t border-[var(--q-line)] flex items-center justify-between gap-4">
            <button
              type="button"
              disabled={step === 0}
              onClick={() => goStep(step - 1)}
              className="btn-icon inline-flex min-h-[44px] items-center gap-2 border border-[var(--q-line)] px-4 type-label text-ink disabled:opacity-35 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Previous</span>
            </button>

            {step < STEPS.length - 1 ? (
              <button
                type="button"
                onClick={() => goStep(step + 1)}
                className="btn-primary inline-flex min-h-[46px] items-center gap-2 px-6 type-label cursor-pointer"
              >
                <span>Next step</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => goStep(0)}
                className="type-mono text-xs text-ink-muted hover:text-ink cursor-pointer"
              >
                Edit from start
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
