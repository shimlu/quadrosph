'use client';

import React, { useState } from 'react';
import { Mail, Phone } from 'lucide-react';
import { BRAND } from '@/data/brand';
import { CATEGORIES } from '@/data/categories';
import { PreviewImage } from '@/components/ui/PreviewImage';
import { OpenFrameDatum } from '@/components/ui/OpenFrameDatum';
import {
  FacebookIcon,
  InstagramIcon,
  MessengerIcon,
  TikTokIcon,
  ViberIcon,
} from '@/components/brand/SocialIcons';
import {
  buildEmailUrl,
  copyAndOpenMessenger,
  getViberUrl,
} from '@/lib/messaging';
import { Reveal, TextReveal } from '@/components/ui/MotionPrimitives';

export function ShowroomClient() {
  const [visitDate, setVisitDate] = useState('');
  const [timeWindow, setTimeWindow] = useState('Morning (9:00 AM – 12:00 PM)');
  const [interest, setInterest] = useState('Dining Sets & Live Edge Slabs');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  const bookingMessage = [
    'Hi QUADROS! I would like to schedule a workshop consultation or visit:',
    visitDate ? `• Preferred Date: ${visitDate}` : '• Preferred Date: Flexible',
    `• Time Window: ${timeWindow}`,
    `• Looking At: ${interest}`,
    notes.trim() ? `• Notes: ${notes.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const emailHref = buildEmailUrl('QUADROS Workshop Consultation / Visit', bookingMessage);

  const handleMessenger = async () => {
    const ok = await copyAndOpenMessenger(bookingMessage);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 3200);
    }
  };

  return (
    <div>
      {/* Dark Charcoal & Black Hero */}
      <section
        data-theme="dark"
        className="relative overflow-hidden bg-black-q text-paper pt-28 sm:pt-36 pb-20 sm:pb-28 border-b border-[var(--q-line-dark)]"
      >
        <div
          className="pointer-events-none absolute inset-0 q-diamond-pattern opacity-40"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 space-y-6">
            <Reveal immediate y={12}>
              <p className="type-eyebrow text-grain-light">Visit &amp; Contact</p>
            </Reveal>
            <h1 className="type-hero text-paper">
              <TextReveal immediate delay={0.08}>
                Talk to the workshop.
              </TextReveal>
            </h1>
            <Reveal immediate delay={0.14} y={14}>
              <p className="type-body text-ash-q">
                Message us for a free consult &amp; quote, or schedule a walkthrough to check wood
                grains, finishes, and joinery up close.
              </p>
            </Reveal>

            <Reveal immediate delay={0.22} y={12}>
              <dl className="space-y-3 pt-4 type-mono text-ash-q border-t border-[var(--q-line-dark)]">
                <div>
                  <dt className="text-paper">WORKSHOP ADDRESS</dt>
                  <dd className="mt-0.5 text-grain-light">{BRAND.address}</dd>
                </div>
                <div>
                  <dt className="text-paper">HOURS</dt>
                  <dd className="mt-0.5 text-grain-light">{BRAND.hours}</dd>
                </div>
                <div>
                  <dt className="text-paper">CALL / VIBER</dt>
                  <dd className="mt-0.5">
                    <a
                      href={BRAND.phoneHref}
                      className="text-paper hover:text-grain-light underline underline-offset-4"
                    >
                      {BRAND.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-paper">EMAIL</dt>
                  <dd className="mt-0.5">
                    <a
                      href={`mailto:${BRAND.email}`}
                      className="text-paper hover:text-grain-light underline underline-offset-4"
                    >
                      {BRAND.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <OpenFrameDatum
              theme="dark"
              dimensionsLabel="QUADROS WORKSHOP"
              finishLabel="MADE TO ORDER · PH"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-[3px] border-paper/20 bg-charcoal">
                <PreviewImage
                  src="/images/quadros/dining-sets/live-edge-dining-set-curved-armchairs.jpg"
                  alt="QUADROS live-edge solid wood dining set with curved armchairs"
                  cropMode="clean"
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                />
              </div>
            </OpenFrameDatum>
          </div>
        </div>
      </section>

      {/* Map Placeholder + Social Channels + Booking Composer */}
      <section id="book" className="bg-mist text-ink py-20 sm:py-28">
        <div className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Workshop Map Schematic & All Social Channels */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className="type-h2 text-ink">Where &amp; how to reach us</h2>
            <div className="border-[3px] border-black-q bg-paper p-6 space-y-5">
              <svg
                viewBox="0 0 360 190"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-auto text-ink"
                role="img"
                aria-label="Workshop map schematic placeholder"
              >
                <rect width="360" height="190" fill="#EDEEEC" />
                <path d="M0 45 L360 145" stroke="#111111" strokeOpacity="0.14" strokeWidth="1.5" />
                <path d="M90 0 L150 190" stroke="#111111" strokeOpacity="0.12" strokeWidth="1" />
                <path d="M245 0 L210 190" stroke="#111111" strokeOpacity="0.12" strokeWidth="1" />
                <polygon points="180,76 196,92 180,108 164,92" fill="#0D0D0D" />
                <polygon points="180,84 188,92 180,100 172,92" fill="#A0612F" />
                <text x="206" y="96" fill="#111111" fontSize="10" fontFamily="monospace">
                  QUADROS WORKSHOP
                </text>
              </svg>

              <div className="space-y-1.5 border-t border-[var(--q-line)] pt-4 type-mono text-xs">
                <p className="text-ink">{BRAND.address}</p>
                <p className="text-ink-muted">{BRAND.hours}</p>
                <p className="text-grain pt-1">{BRAND.googleMapsUrl}</p>
              </div>
            </div>

            <div className="border-[3px] border-black-q bg-paper p-6 space-y-4">
              <p className="type-eyebrow text-ink-muted">Official Channels</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={BRAND.messengerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2.5 border border-[var(--q-line)] bg-mist px-3.5 type-label text-ink hover:border-black-q"
                >
                  <MessengerIcon className="h-4 w-4 text-grain" />
                  <span>Messenger</span>
                </a>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2.5 border border-[var(--q-line)] bg-mist px-3.5 type-label text-ink hover:border-black-q"
                >
                  <InstagramIcon className="h-4 w-4" />
                  <span>{BRAND.instagramHandle}</span>
                </a>
                <a
                  href={BRAND.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2.5 border border-[var(--q-line)] bg-mist px-3.5 type-label text-ink hover:border-black-q"
                >
                  <TikTokIcon className="h-4 w-4" />
                  <span>{BRAND.tiktokHandle}</span>
                </a>
                <a
                  href={BRAND.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2.5 border border-[var(--q-line)] bg-mist px-3.5 type-label text-ink hover:border-black-q"
                >
                  <FacebookIcon className="h-4 w-4" />
                  <span>Facebook</span>
                </a>
                <a
                  href={BRAND.viberUrl}
                  className="inline-flex min-h-[44px] items-center gap-2.5 border border-[var(--q-line)] bg-mist px-3.5 type-label text-ink hover:border-black-q"
                >
                  <ViberIcon className="h-4 w-4" />
                  <span>Viber</span>
                </a>
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex min-h-[44px] items-center gap-2.5 border border-[var(--q-line)] bg-mist px-3.5 type-label text-ink hover:border-black-q"
                >
                  <Phone className="h-4 w-4" />
                  <span>{BRAND.phone}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Consultation & Visit Planner (Messenger Primary) */}
          <div className="lg:col-span-7 space-y-6 bg-paper border-[3px] border-black-q p-6 sm:p-10">
            <div className="space-y-2">
              <p className="type-eyebrow text-grain">Free Consult &amp; Visit</p>
              <h2 className="type-h2 text-ink">Schedule a consult or visit.</h2>
              <p className="text-sm text-ink-muted">
                Message us, libre ang consult. Fill in your preferred schedule below and send
                directly on Messenger or email.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="visit-date" className="block type-mono text-ink-muted uppercase">
                  Preferred Date
                </label>
                <input
                  id="visit-date"
                  type="date"
                  value={visitDate}
                  onChange={(e) => setVisitDate(e.target.value)}
                  className="w-full min-h-[48px] border border-[var(--q-line)] bg-mist px-3 text-base text-ink focus:border-grain focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="visit-time" className="block type-mono text-ink-muted uppercase">
                  Time Window
                </label>
                <select
                  id="visit-time"
                  value={timeWindow}
                  onChange={(e) => setTimeWindow(e.target.value)}
                  className="w-full min-h-[48px] border border-[var(--q-line)] bg-mist px-3 text-base text-ink focus:border-grain focus:outline-none"
                >
                  <option>Morning (9:00 AM – 12:00 PM)</option>
                  <option>Afternoon (1:00 PM – 4:00 PM)</option>
                  <option>Late Afternoon (4:00 PM – 6:00 PM)</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="visit-interest" className="block type-mono text-ink-muted uppercase">
                What You Want to Discuss
              </label>
              <select
                id="visit-interest"
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
                className="w-full min-h-[48px] border border-[var(--q-line)] bg-mist px-3 text-base text-ink focus:border-grain focus:outline-none"
              >
                <option>Dining Sets &amp; Live Edge Slabs</option>
                {CATEGORIES.map((c) => (
                  <option key={c.slug} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="visit-notes" className="block type-mono text-ink-muted uppercase">
                Notes or Questions (Optional)
              </label>
              <textarea
                id="visit-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share your room measurements or project location"
                className="w-full border border-[var(--q-line)] bg-mist p-3 text-base text-ink placeholder:text-ink-muted/60 focus:border-grain focus:outline-none"
              />
            </div>

            <div className="pt-2 space-y-3">
              <button
                type="button"
                onClick={handleMessenger}
                className="btn-primary flex w-full min-h-[52px] items-center justify-center gap-2.5 px-6 type-label cursor-pointer"
              >
                <MessengerIcon className="h-4 w-4" />
                <span>
                  {copied ? 'Details Copied — Opening Messenger!' : 'Copy & Book on Messenger'}
                </span>
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={getViberUrl()}
                  className="btn-outline inline-flex min-h-[46px] items-center justify-center gap-2 border border-black-q px-5 type-label text-ink"
                >
                  <ViberIcon className="h-4 w-4" />
                  <span>Message on Viber</span>
                </a>
                <a
                  href={emailHref}
                  className="btn-outline inline-flex min-h-[46px] items-center justify-center gap-2 border border-black-q px-5 type-label text-ink"
                >
                  <Mail className="h-4 w-4" />
                  <span>Send via Email</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
