'use client';

import React, { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Mail, Phone } from 'lucide-react';
import { BRAND } from '@/data/brand';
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

export function ContactClient() {
  const searchParams = useSearchParams();
  const pieceParam = searchParams.get('piece') ?? '';
  const finishParam = searchParams.get('finish') ?? '';

  const [topic, setTopic] = useState(pieceParam ? 'Free Quote & Measurements' : 'Free Consult & Quote');
  const [city, setCity] = useState('');
  const [note, setNote] = useState('');
  const [copied, setCopied] = useState(false);

  const message = [
    'Hi QUADROS!',
    `• Topic: ${topic}`,
    pieceParam ? `• Piece: ${pieceParam}` : null,
    finishParam ? `• Finish: ${finishParam}` : null,
    city.trim() ? `• Delivery Location: ${city.trim()}` : null,
    note.trim() ? `• Message: ${note.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const emailHref = buildEmailUrl(`QUADROS Inquiry — ${topic}`, message);

  const handleMessenger = async () => {
    const ok = await copyAndOpenMessenger(message);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 3200);
    }
  };

  return (
    <div className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12 pt-24 sm:pt-32 pb-28">
      <header className="max-w-3xl pb-12 border-b border-[var(--q-line)]">
        <p className="type-eyebrow text-grain mb-3">Direct Message &amp; Quote</p>
        <h1 className="type-h2 text-ink mb-4">DM for a free consult &amp; quote.</h1>
        <p className="type-body text-ink-muted">
          Send your dimensions, a reference photo, or just a rough idea. Message us, libre ang
          consult.
        </p>
      </header>

      <div className="pt-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Direct Channels */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2 border-[3px] border-black-q bg-paper p-6">
            <h2 className="type-mono text-ink-muted uppercase">Workshop Details</h2>
            <p className="type-body text-ink text-sm">{BRAND.address}</p>
            <p className="type-mono text-ink-muted text-xs">{BRAND.hours}</p>
          </div>

          <div className="space-y-3 border-[3px] border-black-q bg-paper p-6">
            <h2 className="type-mono text-ink-muted uppercase">Call / Viber / Email</h2>
            <a
              href={BRAND.phoneHref}
              className="type-card text-ink hover:text-grain min-h-[44px] flex items-center gap-2.5"
            >
              <Phone className="h-4 w-4 text-grain" />
              <span>{BRAND.phone}</span>
            </a>
            <a
              href={getViberUrl()}
              className="type-label text-ink hover:text-grain min-h-[44px] flex items-center gap-2.5"
            >
              <ViberIcon className="h-4 w-4" />
              <span>Viber ({BRAND.phone})</span>
            </a>
            <a
              href={`mailto:${BRAND.email}`}
              className="type-label text-ink hover:text-grain min-h-[44px] flex items-center gap-2.5"
            >
              <Mail className="h-4 w-4" />
              <span>{BRAND.email}</span>
            </a>
          </div>

          <div className="space-y-3 border-[3px] border-black-q bg-paper p-6">
            <h2 className="type-mono text-ink-muted uppercase">Social Media</h2>
            <div className="flex flex-wrap gap-3">
              <a
                href={BRAND.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 border border-[var(--q-line)] bg-mist px-4 type-label text-ink hover:border-black-q"
              >
                <FacebookIcon className="h-4 w-4" />
                <span>Facebook</span>
              </a>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 border border-[var(--q-line)] bg-mist px-4 type-label text-ink hover:border-black-q"
              >
                <InstagramIcon className="h-4 w-4" />
                <span>{BRAND.instagramHandle}</span>
              </a>
              <a
                href={BRAND.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 border border-[var(--q-line)] bg-mist px-4 type-label text-ink hover:border-black-q"
              >
                <TikTokIcon className="h-4 w-4" />
                <span>{BRAND.tiktokHandle}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Messenger + Email Composer */}
        <div className="lg:col-span-7 space-y-6 bg-paper border-[3px] border-black-q p-6 sm:p-10">
          {pieceParam && (
            <div className="border-b border-[var(--q-line)] pb-4 type-mono text-ink">
              SELECTED PIECE: {pieceParam.toUpperCase()}
              {finishParam ? ` · ${finishParam.toUpperCase()}` : ''}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="contact-topic" className="block type-mono text-ink-muted uppercase">
                Inquiry Type
              </label>
              <select
                id="contact-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full min-h-[48px] border border-[var(--q-line)] bg-mist px-3 text-base text-ink focus:border-grain focus:outline-none"
              >
                <option>Free Consult &amp; Quote</option>
                <option>Custom Furniture / Sizing</option>
                <option>Modular Cabinets / Fit-out</option>
                <option>Doors &amp; Jambs</option>
                <option>General Carpentry</option>
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="contact-city" className="block type-mono text-ink-muted uppercase">
                City / Province
              </label>
              <input
                id="contact-city"
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g. Quezon City / Pampanga"
                className="w-full min-h-[48px] border border-[var(--q-line)] bg-mist px-3 text-base text-ink placeholder:text-ink-muted/60 focus:border-grain focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="contact-note" className="block type-mono text-ink-muted uppercase">
              Message (Optional)
            </label>
            <textarea
              id="contact-note"
              rows={4}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Share dimensions, seating count, or project timeline"
              className="w-full border border-[var(--q-line)] bg-mist p-3 text-base text-ink placeholder:text-ink-muted/60 focus:border-grain focus:outline-none"
            />
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-4">
            <button
              type="button"
              onClick={handleMessenger}
              className="btn-primary flex-1 inline-flex min-h-[52px] items-center justify-center gap-2 px-6 type-label cursor-pointer"
            >
              <MessengerIcon className="h-4 w-4" />
              <span>
                {copied ? 'Copied — Opening Messenger!' : 'Copy & Send on Messenger'}
              </span>
            </button>
            <a
              href={emailHref}
              className="btn-outline flex-1 inline-flex min-h-[52px] items-center justify-center gap-2 border border-black-q px-6 type-label text-ink"
            >
              <Mail className="h-4 w-4" />
              <span>Send via Email</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
