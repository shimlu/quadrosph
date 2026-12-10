'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Minus, Plus, Copy, Check } from 'lucide-react';
import { useQuote, MAX_QUOTE_ITEMS } from '@/components/providers/QuoteProvider';
import { PreviewImage } from '@/components/ui/PreviewImage';
import { buildWhatsAppUrl, getMessengerUrl } from '@/lib/messaging';
import { EASE_SETTLE } from '@/components/ui/MotionPrimitives';

export function QuoteDrawer() {
  const { items, isOpen, closeDrawer, removeItem, updateQty, clearQuote, buildQuoteText } =
    useQuote();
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
  const whatsappUrl = buildWhatsAppUrl(quoteText);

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
    try {
      await navigator.clipboard.writeText(quoteText);
      setCopiedMode('messenger');
      setTimeout(() => setCopiedMode('none'), 3000);
    } catch {
      // clipboard unavailable
    }
    window.open(getMessengerUrl(), '_blank', 'noopener,noreferrer');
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
            transition={{ duration: 0.25 }}
            onClick={closeDrawer}
            className="absolute inset-0 bg-basalt/60"
          />

          {/* Slide-over Panel */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Your Quote List"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-limestone text-timber border-l border-[var(--line-hairline)] shadow-2xl"
            style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[var(--line-hairline)] px-5 py-4">
              <div>
                <h2 className="type-card text-timber">
                  Your Quote ({items.length}/{MAX_QUOTE_ITEMS})
                </h2>
                <p className="type-mono text-ash">Maximum 5 items per quote</p>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close quote drawer"
                className="btn-icon inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-transparent text-timber hover:text-narra cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Items */}
            <div data-lenis-prevent className="flex-1 overflow-y-auto px-5 py-5">
              {items.length === 0 ? (
                <div className="py-16 text-center space-y-4">
                  <p className="type-card text-timber">Your quote list is empty.</p>
                  <p className="text-sm text-ash">
                    Select up to 5 pieces from our catalog to copy a quote link or send via WhatsApp or Messenger.
                  </p>
                  <div className="pt-2">
                    <Link
                      href="/products"
                      onClick={closeDrawer}
                      className="link-editorial type-label inline-flex min-h-[44px] items-center gap-1.5 text-narra"
                    >
                      <span>Browse products</span>
                      <span className="link-arrow" aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              ) : (
                <ul className="divide-y divide-[var(--line-hairline)]">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.li
                        key={item.key}
                        layout
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 24, height: 0 }}
                        transition={{ duration: 0.25, ease: EASE_SETTLE }}
                        className="py-4 flex gap-4 overflow-hidden"
                      >
                        <Link
                          href={`/products/${item.slug}?finish=${encodeURIComponent(item.finishId)}`}
                          onClick={closeDrawer}
                          className="relative h-24 w-20 shrink-0 overflow-hidden bg-limestone-soft group"
                        >
                          <div className="h-full w-full transition-transform duration-300 group-hover:scale-105">
                            <PreviewImage
                              src={item.imageSrc}
                              alt={item.name}
                              cropMode={item.cropMode}
                              sizes="80px"
                            />
                          </div>
                        </Link>

                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <Link
                                href={`/products/${item.slug}?finish=${encodeURIComponent(item.finishId)}`}
                                onClick={closeDrawer}
                                className="text-sm font-medium text-timber hover:text-narra truncate transition-colors"
                              >
                                {item.name}
                              </Link>
                              <button
                                type="button"
                                onClick={() => removeItem(item.key)}
                                className="type-mono text-ash hover:text-timber shrink-0 transition-colors cursor-pointer"
                                aria-label={`Remove ${item.name}`}
                              >
                                Remove
                              </button>
                            </div>
                            <p className="type-mono text-ash mt-0.5 truncate">{item.finishName}</p>
                            <p className="type-mono text-ash">{item.dimensionsLabel}</p>
                          </div>

                          <div className="flex items-center gap-2 pt-2">
                            <div className="inline-flex items-center border border-[var(--line-hairline)]">
                              <button
                                type="button"
                                onClick={() => updateQty(item.key, -1)}
                                aria-label={`Decrease quantity of ${item.name}`}
                                className="inline-flex h-8 w-8 items-center justify-center text-timber hover:bg-limestone-soft active:scale-90 transition-all cursor-pointer"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="px-2.5 type-mono text-timber">{item.quantity}</span>
                              <button
                                type="button"
                                onClick={() => updateQty(item.key, 1)}
                                aria-label={`Increase quantity of ${item.name}`}
                                className="inline-flex h-8 w-8 items-center justify-center text-timber hover:bg-limestone-soft active:scale-90 transition-all cursor-pointer"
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

            {/* Footer Actions */}
            {items.length > 0 && (
              <div className="border-t border-[var(--line-hairline)] bg-limestone-soft/60 p-5 space-y-3">
                <button
                  type="button"
                  onClick={handleCopyQuote}
                  className="btn-outline flex w-full min-h-[48px] items-center justify-center gap-2 border border-timber bg-transparent text-timber type-label cursor-pointer"
                >
                  {copiedMode === 'copy' ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>Quote &amp; Links Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copy Quote Text &amp; Links</span>
                    </>
                  )}
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary flex w-full min-h-[50px] items-center justify-center type-label"
                >
                  Send Quote via WhatsApp
                </a>

                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    onClick={handleMessenger}
                    className="link-editorial type-label inline-flex min-h-[44px] items-center text-timber hover:text-narra cursor-pointer"
                  >
                    {copiedMode === 'messenger'
                      ? 'Copied — Opening Messenger →'
                      : 'Copy & Open Messenger →'}
                  </button>
                  <button
                    type="button"
                    onClick={clearQuote}
                    className="type-mono min-h-[44px] text-ash hover:text-timber transition-colors cursor-pointer"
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

