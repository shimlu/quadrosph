'use client';

import React, { useState } from 'react';
import { SHOWROOM } from '@/data/showroom';
import { CATEGORIES } from '@/data/categories';
import { PreviewImage } from '@/components/ui/PreviewImage';
import { OpenFrameDatum } from '@/components/ui/OpenFrameDatum';
import { buildWhatsAppUrl, getMessengerUrl } from '@/lib/messaging';
import { Reveal, TextReveal } from '@/components/ui/MotionPrimitives';

export function ShowroomClient() {
  const [visitDate, setVisitDate] = useState('');
  const [timeWindow, setTimeWindow] = useState('Morning (9:00 AM – 12:00 PM)');
  const [interest, setInterest] = useState('Dining Sets & Slabs');
  const [copied, setCopied] = useState(false);

  const bookingMessage = [
    'Hello, I would like to book a showroom visit:',
    visitDate ? `• Preferred Date: ${visitDate}` : '• Preferred Date: Flexible',
    `• Time Window: ${timeWindow}`,
    `• Categories of Interest: ${interest}`,
  ].join('\n');

  const whatsappBookingUrl = buildWhatsAppUrl(bookingMessage);

  const handleMessenger = async () => {
    try {
      await navigator.clipboard.writeText(bookingMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      // clipboard optional
    }
    window.open(getMessengerUrl(), '_blank', 'noopener,noreferrer');
  };

  return (
    <div>
      {/* Dark Kiln Basalt Hero */}
      <section
        data-theme="dark"
        className="bg-basalt text-chalk pt-28 sm:pt-36 pb-20 sm:pb-28 border-b border-[var(--line-hairline-dark)]"
      >
        <div className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 space-y-6">
            <Reveal immediate y={12}>
              <p className="type-mono text-chalk-muted uppercase">Showroom & Workshop</p>
            </Reveal>
            <h1 className="type-hero text-chalk">
              <TextReveal immediate delay={0.08}>Visit the showroom.</TextReveal>
            </h1>
            <Reveal immediate delay={0.18} y={14}>
              <p className="type-body text-chalk-muted">
                Walk the studio, inspect joinery joints in person, and compare oiled hardwood finishes in natural daylight.
              </p>
            </Reveal>
            <Reveal immediate delay={0.26} y={12}>
              <dl className="space-y-3 pt-2 type-mono text-chalk-muted border-t border-[var(--line-hairline-dark)]">
              <div className="pt-3">
                <dt className="text-chalk">ADDRESS</dt>
                <dd className="mt-0.5">{SHOWROOM.address}</dd>
              </div>
              <div>
                <dt className="text-chalk">HOURS</dt>
                <dd className="mt-0.5">{SHOWROOM.hours}</dd>
              </div>
              <div>
                <dt className="text-chalk">DIRECT LINES</dt>
                <dd className="mt-0.5 flex flex-wrap gap-4">
                  {SHOWROOM.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s+/g, '')}`}
                      className="text-chalk hover:text-narra-dark underline underline-offset-4"
                    >
                      {phone}
                    </a>
                  ))}
                </dd>
              </div>
            </dl>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <OpenFrameDatum theme="dark" dimensionsLabel="STUDIO" finishLabel="SHOWROOM GALLERY">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <PreviewImage
                  src="/images/hero/studio-hero.jpg"
                  alt="Meridian Woodworks showroom interior"
                  cropMode="clean"
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                />
              </div>
            </OpenFrameDatum>
          </div>
        </div>
      </section>

      {/* Map Schematic + Appointment Planner */}
      <section id="book" className="bg-limestone text-timber py-20 sm:py-28">
        <div className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Static Architectural Map Card */}
          <div className="lg:col-span-5 space-y-5">
            <h2 className="type-h2 text-timber">Directions</h2>
            <div className="border border-[var(--line-hairline)] bg-limestone-soft p-6 space-y-4">
              <svg
                viewBox="0 0 360 200"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-auto text-timber"
                role="img"
                aria-label="Schematic location map"
              >
                <rect width="360" height="200" fill="none" />
                <path d="M20 150 Q120 120 210 130 T340 60" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.5" />
                <path d="M80 20 L130 180" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1" />
                <path d="M230 20 L210 180" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1" />
                <circle cx="196" cy="112" r="6" fill="#7D4624" />
                <circle cx="196" cy="112" r="14" stroke="#7D4624" strokeOpacity="0.4" />
                <text x="214" y="116" fill="currentColor" fontSize="10" fontFamily="monospace">
                  STUDIO SHOWROOM
                </text>
              </svg>
              <div className="flex items-center justify-between pt-2 border-t border-[var(--line-hairline)]">
                <span className="type-mono text-ash">{SHOWROOM.city}</span>
                <a
                  href={SHOWROOM.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="type-label text-narra hover:underline min-h-[44px] inline-flex items-center"
                >
                  Open in Google Maps →
                </a>
              </div>
            </div>
          </div>

          {/* Appointment Planner (WhatsApp + Messenger, zero email/API) */}
          <div className="lg:col-span-7 space-y-6 bg-limestone-soft/60 border border-[var(--line-hairline)] p-6 sm:p-10">
            <div className="space-y-2">
              <p className="type-mono text-ash uppercase">Private Consultation</p>
              <h2 className="type-h2 text-timber">Book a showroom visit.</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="visit-date" className="block type-mono text-ash uppercase">
                  Preferred Date
                </label>
                <input
                  id="visit-date"
                  type="date"
                  value={visitDate}
                  onChange={(e) => setVisitDate(e.target.value)}
                  className="w-full min-h-[48px] border border-[var(--line-hairline)] bg-limestone px-3 text-base text-timber focus:border-narra focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="visit-time" className="block type-mono text-ash uppercase">
                  Time Window
                </label>
                <select
                  id="visit-time"
                  value={timeWindow}
                  onChange={(e) => setTimeWindow(e.target.value)}
                  className="w-full min-h-[48px] border border-[var(--line-hairline)] bg-limestone px-3 text-base text-timber focus:border-narra focus:outline-none"
                >
                  <option>Morning (9:00 AM – 12:00 PM)</option>
                  <option>Afternoon (1:00 PM – 4:00 PM)</option>
                  <option>Late Afternoon (4:00 PM – 6:00 PM)</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="visit-interest" className="block type-mono text-ash uppercase">
                Pieces You Wish to Inspect
              </label>
              <select
                id="visit-interest"
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
                className="w-full min-h-[48px] border border-[var(--line-hairline)] bg-limestone px-3 text-base text-timber focus:border-narra focus:outline-none"
              >
                <option>Dining Sets &amp; Slabs</option>
                {CATEGORIES.map((c) => (
                  <option key={c.slug} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-4">
              <a
                href={whatsappBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex-1 inline-flex min-h-[52px] items-center justify-center px-6 type-label"
              >
                Confirm via WhatsApp
              </a>
              <button
                type="button"
                onClick={handleMessenger}
                className="btn-outline flex-1 inline-flex min-h-[52px] items-center justify-center border border-timber px-6 type-label text-timber cursor-pointer"
              >
                {copied ? 'Copied — Opening Messenger' : 'Book on Messenger'}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

