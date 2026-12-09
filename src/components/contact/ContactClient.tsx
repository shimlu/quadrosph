'use client';

import React, { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { SHOWROOM } from '@/data/showroom';
import { buildWhatsAppUrl, getMessengerUrl } from '@/lib/messaging';

export function ContactClient() {
  const searchParams = useSearchParams();
  const pieceParam = searchParams.get('piece') ?? '';
  const finishParam = searchParams.get('finish') ?? '';

  const [topic, setTopic] = useState(pieceParam ? 'Pricing & Lead Time' : 'General Inquiry');
  const [city, setCity] = useState('');
  const [note, setNote] = useState('');
  const [copied, setCopied] = useState(false);

  const message = [
    'Hello,',
    `• Topic: ${topic}`,
    pieceParam ? `• Piece: ${pieceParam}` : null,
    finishParam ? `• Finish: ${finishParam}` : null,
    city.trim() ? `• Delivery Location: ${city.trim()}` : null,
    note.trim() ? `• Message: ${note.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappUrl = buildWhatsAppUrl(message);

  const handleMessenger = async () => {
    try {
      await navigator.clipboard.writeText(message);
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
        <p className="type-mono text-ash uppercase mb-3">Direct Concierge</p>
        <h1 className="type-h2 text-timber mb-4">Speak directly with our workshop.</h1>
        <p className="type-body text-ash">
          For pricing, timber availability, trade specifications, or custom dimensions, message our team on WhatsApp or Messenger.
        </p>
      </header>

      <div className="pt-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Direct Phone & Social */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <h2 className="type-mono text-ash uppercase">Workshop &amp; Showroom</h2>
            <p className="type-body text-timber">{SHOWROOM.address}</p>
            <p className="type-mono text-ash">{SHOWROOM.hours}</p>
          </div>

          <div className="space-y-2 pt-2 border-t border-[var(--line-hairline)]">
            <h2 className="type-mono text-ash uppercase">Call Direct</h2>
            <div className="flex flex-col gap-1">
              {SHOWROOM.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/\s+/g, '')}`}
                  className="type-card text-timber hover:text-narra min-h-[44px] inline-flex items-center"
                >
                  {phone}
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-[var(--line-hairline)]">
            <h2 className="type-mono text-ash uppercase">Social</h2>
            <a
              href={SHOWROOM.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="type-label text-narra hover:underline min-h-[44px] inline-flex items-center"
            >
              Studio Page →
            </a>
          </div>
        </div>

        {/* WhatsApp + Messenger Composer */}
        <div className="lg:col-span-7 space-y-6 bg-limestone-soft/60 border border-[var(--line-hairline)] p-6 sm:p-10">
          {pieceParam && (
            <div className="border-b border-[var(--line-hairline)] pb-4 type-mono text-timber">
              SELECTED PIECE: {pieceParam.toUpperCase()}
              {finishParam ? ` · ${finishParam.toUpperCase()}` : ''}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="contact-topic" className="block type-mono text-ash uppercase">
                Inquiry Type
              </label>
              <select
                id="contact-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full min-h-[48px] border border-[var(--line-hairline)] bg-limestone px-3 text-base text-timber focus:border-narra focus:outline-none"
              >
                <option>Pricing &amp; Lead Time</option>
                <option>Bespoke / Custom Sizing</option>
                <option>Trade / Architect Specification</option>
                <option>Showroom Visit</option>
                <option>General Inquiry</option>
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="contact-city" className="block type-mono text-ash uppercase">
                City / Province
              </label>
              <input
                id="contact-city"
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g. City / Region"
                className="w-full min-h-[48px] border border-[var(--line-hairline)] bg-limestone px-3 text-base text-timber placeholder:text-ash/60 focus:border-narra focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="contact-note" className="block type-mono text-ash uppercase">
              Message (Optional)
            </label>
            <textarea
              id="contact-note"
              rows={4}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Share dimensions, seating count, or target delivery window"
              className="w-full border border-[var(--line-hairline)] bg-limestone p-3 text-base text-timber placeholder:text-ash/60 focus:border-narra focus:outline-none"
            />
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex min-h-[52px] items-center justify-center bg-basalt text-chalk px-6 type-label hover:bg-basalt-elev transition-colors"
            >
              Continue on WhatsApp
            </a>
            <button
              type="button"
              onClick={handleMessenger}
              className="flex-1 inline-flex min-h-[52px] items-center justify-center border border-timber px-6 type-label text-timber hover:bg-timber hover:text-chalk transition-colors"
            >
              {copied ? 'Copied — Opening Messenger' : 'Continue on Messenger'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

