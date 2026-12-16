'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X, Minus, Plus, Copy, Check, Mail } from 'lucide-react';
import { useQuote, MAX_QUOTE_ITEMS } from '@/components/providers/QuoteProvider';
import { PreviewImage } from '@/components/ui/PreviewImage';
import { TransitionLink } from '@/components/motion/TransitionLink';
import { MessengerIcon, ViberIcon } from '@/components/brand/SocialIcons';
import {
  buildEmailUrl,
  copyAndOpenMessenger,
  getMessengerUrl,
  getViberUrl,
} from '@/lib/messaging';
import { EASE_SETTLE } from '@/components/ui/MotionPrimitives';

export function QuoteDrawer() {
  const { items, isOpen, closeDrawer, removeItem, updateQty, clearQuote, buildQuoteText } =
    useQuote();
  const shouldReduce = useReducedMotion();
  const [copiedMode, setCopiedMode] = useState<'none' | 'copy' | 'messenger'>('none');

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, closeDrawer]);

  const quoteText = buildQuoteText();
  const emailHref = buildEmailUrl('QUADROS Free Consult & Quote Request', quoteText);

  const handleCopyQuote = async () => {
    try {
      await navigator.clipboard.writeText(quoteText);
      setCopiedMode('copy');
      setTimeout(() => setCopiedMode('none'), 2500);
    } catch {
      // clipboard unavailable
    }
  };

  const handleMessenger = async () => {
    const ok = await copyAndOpenMessenger(quoteText);
    if (ok) {
      setCopiedMode('messenger');
      setTimeout(() => setCopiedMode('none'), 3500);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={closeDrawer}
            className="absolute inset-0 bg-black-q/70"
          />

          {/* Slide-over Panel */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Your Free Quote List"
            initial={shouldReduce ? { opacity: 0 } : { x: '100%' }}
            animate={shouldReduce ? { opacity: 1 } : { x: 0 }}
            exit={shouldReduce ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: 0.35, ease: EASE_SETTLE }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-mist text-ink border-l-[3px] border-black-q shadow-2xl"
            style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[var(--q-line)] px-5 py-4 bg-paper">
              <div>
                <h2 className="type-card text-ink">
                  Free Quote List ({items.length}/{MAX_QUOTE_ITEMS})
                </h2>
                <p className="type-mono text-ink-muted">Message us, libre ang consult.</p>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close quote drawer"
                className="btn-icon inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[var(--q-line)] text-ink hover:text-grain cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Items */}
            <div data-lenis-prevent className="flex-1 overflow-y-auto px-5 py-5">
              {items.length === 0 ? (
                <div className="py-12 text-center space-y-5">
                  <div className="mx-auto h-10 w-10 rotate-45 bg-charcoal flex items-center justify-center">
                    <span className="-rotate-45 type-mono text-paper text-[11px]">00</span>
                  </div>
                  <div className="space-y-2">
                    <p className="type-card text-ink">No saved pieces yet.</p>
                    <p className="text-sm text-ink-muted max-w-[34ch] mx-auto">
                      Add up to {MAX_QUOTE_ITEMS} pieces from our catalog, or message us straight on Messenger with a photo or sketch.
                    </p>
                  </div>
                  <div className="flex flex-col gap-2.5 pt-2 max-w-xs mx-auto">
                    <a
                      href={getMessengerUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary inline-flex min-h-[48px] items-center justify-center gap-2 px-5 type-label"
                    >
                      <MessengerIcon className="h-4 w-4" />
                      <span>DM on Messenger</span>
                    </a>
                    <TransitionLink
                      href="/commission"
                      onClick={closeDrawer}
                      className="btn-outline inline-flex min-h-[46px] items-center justify-center border border-black-q px-5 type-label text-ink"
                    >
                      Custom Order Form
                    </TransitionLink>
                    <TransitionLink
                      href="/products"
                      onClick={closeDrawer}
                      className="link-editorial type-label inline-flex min-h-[44px] items-center justify-center gap-1.5 text-grain"
                    >
                      <span>Browse furniture</span>
                      <span className="link-arrow" aria-hidden="true">→</span>
                    </TransitionLink>
                  </div>
                </div>
              ) : (
                <ul className="divide-y divide-[var(--q-line)]">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.li
                        key={item.key}
                        layout
                        initial={shouldReduce ? false : { opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={shouldReduce ? { opacity: 0 } : { opacity: 0, x: 24, height: 0 }}
                        transition={{ duration: 0.25, ease: EASE_SETTLE }}
                        className="py-4 flex gap-4 overflow-hidden"
                      >
                        <TransitionLink
                          href={`/products/${item.slug}?finish=${encodeURIComponent(item.finishId)}`}
                          onClick={closeDrawer}
                          className="relative h-24 w-20 shrink-0 overflow-hidden bg-mist-deep border border-black-q/20 group"
                        >
                          <div className="h-full w-full transition-transform duration-300 group-hover:scale-105">
                            <PreviewImage
                              src={item.imageSrc}
                              alt={item.name}
                              cropMode={item.cropMode}
                              sizes="80px"
                            />
                          </div>
                        </TransitionLink>

                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <TransitionLink
                                href={`/products/${item.slug}?finish=${encodeURIComponent(item.finishId)}`}
                                onClick={closeDrawer}
                                className="text-sm font-medium text-ink hover:text-grain truncate transition-colors"
                              >
                                {item.name}
                              </TransitionLink>
                              <button
                                type="button"
                                onClick={() => removeItem(item.key)}
                                className="type-mono text-ink-muted hover:text-ink shrink-0 transition-colors cursor-pointer"
                                aria-label={`Remove ${item.name}`}
                              >
                                Remove
                              </button>
                            </div>
                            <p className="type-mono text-ink-muted mt-0.5 truncate">
                              {item.finishName}
                            </p>
                            <p className="type-mono text-ink-muted">{item.dimensionsLabel}</p>
                          </div>

                          <div className="flex items-center gap-2 pt-2">
                            <div className="inline-flex items-center border border-[var(--q-line)] bg-paper">
                              <button
                                type="button"
                                onClick={() => updateQty(item.key, -1)}
                                aria-label={`Decrease quantity of ${item.name}`}
                                className="inline-flex h-8 w-8 items-center justify-center text-ink hover:bg-mist-deep active:scale-90 transition-all cursor-pointer"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="px-2.5 type-mono text-ink">{item.quantity}</span>
                              <button
                                type="button"
                                onClick={() => updateQty(item.key, 1)}
                                aria-label={`Increase quantity of ${item.name}`}
                                className="inline-flex h-8 w-8 items-center justify-center text-ink hover:bg-mist-deep active:scale-90 transition-all cursor-pointer"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {/* Footer Actions — Messenger Primary */}
            {items.length > 0 && (
              <div className="border-t border-[var(--q-line)] bg-paper p-5 space-y-3">
                <button
                  type="button"
                  onClick={handleMessenger}
                  className="btn-primary flex w-full min-h-[50px] items-center justify-center gap-2 type-label cursor-pointer"
                >
                  <MessengerIcon className="h-4 w-4" />
                  <span>
                    {copiedMode === 'messenger'
                      ? 'Quote Copied — Opening Messenger!'
                      : 'Copy Quote & Send on Messenger'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyQuote}
                  className="btn-outline flex w-full min-h-[46px] items-center justify-center gap-2 border border-black-q bg-transparent text-ink type-label cursor-pointer"
                >
                  {copiedMode === 'copy' ? (
                    <>
                      <Check className="h-4 w-4 text-grain" />
                      <span>Quote Summary Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copy Quote Text &amp; Links</span>
                    </>
                  )}
                </button>

                <div className="flex items-center justify-between gap-2 pt-1">
                  <div className="flex items-center gap-3">
                    <a
                      href={getViberUrl()}
                      className="type-mono inline-flex min-h-[40px] items-center gap-1.5 text-ink hover:text-grain"
                    >
                      <ViberIcon className="h-3.5 w-3.5" />
                      <span>Viber</span>
                    </a>
                    <span className="text-ink-muted" aria-hidden="true">·</span>
                    <a
                      href={emailHref}
                      className="type-mono inline-flex min-h-[40px] items-center gap-1.5 text-ink hover:text-grain"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Email</span>
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={clearQuote}
                    className="type-mono min-h-[40px] text-ink-muted hover:text-ink transition-colors cursor-pointer"
                  >
                    Clear all
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
