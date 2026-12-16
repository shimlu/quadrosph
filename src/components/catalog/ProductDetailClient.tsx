'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';
import type { Product, Space } from '@/types/catalog';
import { CATEGORIES } from '@/data/categories';
import { PreviewImage } from '@/components/ui/PreviewImage';
import { DragCarousel } from '@/components/ui/DragCarousel';
import { Diamond } from '@/components/ui/Diamond';
import { TransitionLink } from '@/components/motion/TransitionLink';
import { ProductCard } from '@/components/catalog/ProductCard';
import { MessengerIcon } from '@/components/brand/SocialIcons';
import { useQuote, MAX_QUOTE_ITEMS } from '@/components/providers/QuoteProvider';
import { formatPrice } from '@/lib/format';
import { copyAndOpenMessenger } from '@/lib/messaging';

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
  relatedSpaces: Space[];
}

export function ProductDetailClient({
  product,
  relatedProducts,
  relatedSpaces,
}: ProductDetailClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const shouldReduce = useReducedMotion();

  const initialFinishId = searchParams.get('finish');
  const defaultFinish =
    product.finishes.find((f) => f.id === initialFinishId) ?? product.finishes[0];

  const [activeFinishId, setActiveFinishId] = useState(defaultFinish.id);
  const [unit, setUnit] = useState<'cm' | 'in'>('cm');
  const [zoomSrc, setZoomSrc] = useState<string | null>(null);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [messengerCopied, setMessengerCopied] = useState(false);
  const { items, addItem, hasItem, openDrawer } = useQuote();

  const activeFinish = useMemo(
    () => product.finishes.find((f) => f.id === activeFinishId) ?? product.finishes[0],
    [product.finishes, activeFinishId]
  );

  useEffect(() => {
    const preload = () => {
      for (const f of product.finishes) {
        for (const img of f.productImages) {
          const el = new window.Image();
          el.src = img.src;
        }
      }
    };
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(preload);
      return () => window.cancelIdleCallback(id);
    }
    const timer = setTimeout(preload, 300);
    return () => clearTimeout(timer);
  }, [product.finishes]);

  useEffect(() => {
    const onScroll = () => {
      setShowStickyBar(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const selectFinish = (finishId: string) => {
    setActiveFinishId(finishId);
    const next = new URLSearchParams(searchParams.toString());
    next.set('finish', finishId);
    router.replace(`${pathname}?${next.toString()}`, { scroll: false });
  };

  const hasExactDimensions =
    typeof product.dimensions.w === 'number' &&
    product.dimensions.w > 0 &&
    typeof product.dimensions.d === 'number' &&
    product.dimensions.d > 0 &&
    typeof product.dimensions.h === 'number' &&
    product.dimensions.h > 0;

  const formatDim = (cm?: number) => {
    if (!cm) return 'Custom';
    if (unit === 'cm') return `${cm} cm`;
    return `${(cm / 2.54).toFixed(1)} in`;
  };

  const dimensionsSummary = hasExactDimensions
    ? `${product.dimensions.w} × ${product.dimensions.d} × ${product.dimensions.h} cm`
    : product.dimensions.note || 'Made to your measurements';

  const categoryDef = CATEGORIES.find((c) => c.slug === product.category);

  const alreadyInQuote = hasItem(product.slug, activeFinish.id);
  const quoteFull = !alreadyInQuote && items.length >= MAX_QUOTE_ITEMS;

  const handleAskOnMessenger = async () => {
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    const url = `${origin}/products/${product.slug}?finish=${encodeURIComponent(activeFinish.id)}`;
    const msg = `Hi QUADROS! I'd like to ask about ${product.name} (${product.sku}) in ${activeFinish.name}.\nLink: ${url}`;
    const ok = await copyAndOpenMessenger(msg);
    if (ok) {
      setMessengerCopied(true);
      setTimeout(() => setMessengerCopied(false), 3200);
    }
  };

  const handleAddToQuote = () => {
    if (alreadyInQuote || quoteFull) {
      openDrawer();
      return;
    }
    const primaryImg = activeFinish.productImages[0];
    const res = addItem({
      slug: product.slug,
      sku: product.sku,
      name: product.name,
      finishId: activeFinish.id,
      finishName: activeFinish.name,
      imageSrc: primaryImg?.src ?? '',
      cropMode: primaryImg?.cropMode ?? 'clean',
      dimensionsLabel: dimensionsSummary,
    });
    if (res.ok || res.reason === 'limit') {
      openDrawer();
    }
  };

  const quoteButtonLabel = alreadyInQuote
    ? `In quote list (${items.length}/${MAX_QUOTE_ITEMS})`
    : quoteFull
      ? `Quote list full (${MAX_QUOTE_ITEMS}/${MAX_QUOTE_ITEMS})`
      : 'Add to quote list';

  const groupedFinishes = useMemo(() => {
    const groups: Record<string, typeof product.finishes> = {};
    for (const f of product.finishes) {
      if (!groups[f.materialGroup]) groups[f.materialGroup] = [];
      groups[f.materialGroup].push(f);
    }
    return groups;
  }, [product.finishes]);

  return (
    <div className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12 pt-24 sm:pt-32 pb-28">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="mb-6 sm:mb-8 type-mono text-ink-muted">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <TransitionLink href="/products" className="hover:text-ink">
              Furniture
            </TransitionLink>
          </li>
          <li aria-hidden="true">/</li>
          {categoryDef && (
            <>
              <li>
                <TransitionLink
                  href={`/products/category/${categoryDef.slug}`}
                  className="hover:text-ink"
                >
                  {categoryDef.name}
                </TransitionLink>
              </li>
              <li aria-hidden="true">/</li>
            </>
          )}
          <li className="text-ink truncate max-w-[40ch]" aria-current="page">
            {product.name}
          </li>
        </ol>
      </nav>

      {/* Main 12-Column Product Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left 7 Columns: Clean Gallery */}
        <div className="lg:col-span-7 space-y-6">
          {/* Mobile horizontal swipe gallery */}
          <div className="flex lg:hidden overflow-x-auto snap-x snap-mandatory no-scrollbar gap-3">
            {activeFinish.productImages.map((img, idx) => (
              <button
                key={`${activeFinish.id}-m-${idx}`}
                type="button"
                onClick={() => setZoomSrc(img.src)}
                className="relative aspect-[4/5] w-full shrink-0 snap-center overflow-hidden border-[3px] border-black-q bg-mist-deep text-left"
                aria-label={`Zoom ${img.alt}`}
              >
                <PreviewImage
                  src={img.src}
                  alt={img.alt}
                  cropMode={img.cropMode}
                  objectPosition={img.objectPosition}
                  priority={idx === 0}
                  sizes="100vw"
                />
              </button>
            ))}
          </div>

          {/* Desktop vertical stack */}
          <div className="hidden lg:block space-y-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFinish.id}
                initial={shouldReduce ? false : { opacity: 0.25 }}
                animate={{ opacity: 1 }}
                exit={shouldReduce ? undefined : { opacity: 0.25 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-5"
              >
                {activeFinish.productImages.map((img, idx) => {
                  const Wrapper = idx === 0 && !shouldReduce ? motion.div : 'div';
                  const wrapperProps =
                    idx === 0 && !shouldReduce
                      ? {
                          layoutId: `product-hero-${product.slug}`,
                          transition: { duration: 0.55, ease: [0.65, 0, 0.35, 1] },
                        }
                      : {};
                  return (
                    <Wrapper
                      key={`${activeFinish.id}-d-${idx}`}
                      {...(wrapperProps as Record<string, unknown>)}
                      className={`group relative w-full overflow-hidden border-[3px] border-black-q bg-mist-deep ${
                        idx === 0 ? 'aspect-[4/5]' : 'aspect-[16/10]'
                      }`}
                    >
                      <PreviewImage
                        src={img.src}
                        alt={img.alt}
                        cropMode={img.cropMode}
                        objectPosition={img.objectPosition}
                        priority={idx === 0}
                        sizes="58vw"
                      />
                      <button
                        type="button"
                        onClick={() => setZoomSrc(img.src)}
                        aria-label={`Zoom image ${idx + 1}`}
                        className="absolute bottom-4 right-4 inline-flex min-h-[44px] min-w-[44px] items-center justify-center bg-black-q/85 text-paper opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity cursor-pointer"
                      >
                        <ZoomIn className="h-4 w-4" />
                      </button>
                    </Wrapper>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Right 5 Columns: Sticky Specs & Messenger-First Actions */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-7 bg-paper border-[3px] border-black-q p-6 sm:p-8">
          <div className="space-y-3 border-b border-[var(--q-line)] pb-6">
            <div className="flex items-center justify-between type-mono text-ink-muted">
              <span>{product.collection}</span>
              <span>{product.sku}</span>
            </div>
            <h1 className="type-h2 text-ink">{product.name}</h1>
            <div className="pt-1">
              <p className="type-card text-grain">
                {formatPrice(product.price, product.priceCurrency, product.priceNote)}
              </p>
            </div>
            <p className="type-body text-ink-muted pt-1">{product.story}</p>
          </div>

          {/* Finish Diamond Swatches */}
          <div className="space-y-4 border-b border-[var(--q-line)] pb-6">
            <div className="flex items-baseline justify-between gap-2">
              <span className="type-mono text-ink-muted uppercase">Finish Option</span>
              <span className="text-sm font-medium text-ink">{activeFinish.name}</span>
            </div>

            {Object.entries(groupedFinishes).map(([group, finishes]) => (
              <div key={group} className="space-y-2">
                <p className="type-mono text-ink-muted">{group}</p>
                <div className="flex flex-wrap gap-4" role="radiogroup" aria-label={`${group} finishes`}>
                  {finishes.map((f) => {
                    const selected = f.id === activeFinish.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        aria-label={f.name}
                        onClick={() => selectFinish(f.id)}
                        className={`relative h-12 w-12 p-1 cursor-pointer transition-transform duration-200 hover:scale-105 active:scale-95 ${
                          selected ? 'ring-2 ring-grain ring-offset-2 ring-offset-paper' : ''
                        }`}
                      >
                        <Diamond bevel className="h-full w-full">
                          <div
                            className="h-full w-full border border-black-q/30"
                            style={{ backgroundColor: f.swatchHex }}
                          />
                        </Diamond>
                        <span className="sr-only">{f.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Dimensions */}
          <div className="space-y-4 border-b border-[var(--q-line)] pb-6">
            <div className="flex items-center justify-between">
              <span className="type-mono text-ink-muted uppercase">Dimensions</span>
              {hasExactDimensions && (
                <div className="inline-flex border border-[var(--q-line)]" role="group" aria-label="Dimension units">
                  {(['cm', 'in'] as const).map((u) => {
                    const isActive = unit === u;
                    return (
                      <button
                        key={u}
                        type="button"
                        onClick={() => setUnit(u)}
                        className={`relative min-h-[36px] px-3 type-mono transition-colors cursor-pointer ${
                          isActive ? 'text-paper' : 'text-ink-muted hover:text-ink'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="pdp-unit-active"
                            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                            className="absolute inset-0 bg-black-q"
                          />
                        )}
                        <span className="relative z-10 uppercase">{u}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {hasExactDimensions ? (
              <dl className="grid grid-cols-3 gap-4 type-mono">
                <div>
                  <dt className="text-ink-muted">WIDTH</dt>
                  <dd className="text-ink mt-0.5">{formatDim(product.dimensions.w)}</dd>
                </div>
                <div>
                  <dt className="text-ink-muted">DEPTH</dt>
                  <dd className="text-ink mt-0.5">{formatDim(product.dimensions.d)}</dd>
                </div>
                <div>
                  <dt className="text-ink-muted">HEIGHT</dt>
                  <dd className="text-ink mt-0.5">{formatDim(product.dimensions.h)}</dd>
                </div>
              </dl>
            ) : (
              <p className="text-sm font-medium text-ink">
                {product.dimensions.note || 'Made to your measurements'}
              </p>
            )}
          </div>

          {/* Fabrication & Care */}
          <div className="space-y-4 border-b border-[var(--q-line)] pb-6 text-sm">
            <div className="flex justify-between gap-4">
              <span className="type-mono text-ink-muted">LEAD TIME</span>
              <span className="text-ink">
                {product.leadTime
                  ? `${product.leadTime.min}–${product.leadTime.max} ${product.leadTime.unit}`
                  : '[[CONFIRM: lead time]]'}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="type-mono text-ink-muted">CUSTOM SIZING</span>
              <span className="text-ink">
                {product.dimensions.customizable ? 'Made to order' : 'Fixed'}
              </span>
            </div>
            <div className="pt-1">
              <span className="type-mono text-ink-muted block mb-1">CARE</span>
              <p className="text-ink-muted">{product.care}</p>
            </div>
          </div>

          {/* Primary Action: Ask about this piece (Messenger) + Add to quote list */}
          <div className="space-y-3">
            <button
              type="button"
              onClick={handleAskOnMessenger}
              className="btn-primary flex w-full min-h-[52px] items-center justify-center gap-2.5 type-label cursor-pointer"
            >
              <MessengerIcon className="h-4 w-4" />
              <span>
                {messengerCopied ? 'Copied — Opening Messenger!' : 'Ask about this piece'}
              </span>
            </button>

            <button
              type="button"
              onClick={handleAddToQuote}
              className="btn-outline flex w-full min-h-[48px] items-center justify-center border border-black-q text-ink type-label cursor-pointer"
            >
              {quoteButtonLabel}
            </button>

            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={openDrawer}
                className="type-label inline-flex min-h-[44px] items-center text-ink-muted hover:text-ink transition-colors cursor-pointer"
              >
                Open quote list ({items.length}/{MAX_QUOTE_ITEMS}) →
              </button>
              <TransitionLink
                href="/commission"
                className="type-label inline-flex min-h-[44px] items-center text-ink-muted hover:text-ink transition-colors"
              >
                Custom brief →
              </TransitionLink>
            </div>
          </div>
        </div>
      </div>

      {/* Related Projects */}
      {relatedSpaces.length > 0 && (
        <section className="mt-24 pt-14 border-t border-[var(--q-line)]">
          <div className="flex items-baseline justify-between mb-8">
            <h2 className="type-h2 text-ink">Seen in projects</h2>
            <TransitionLink href="/spaces" className="type-label text-ink-muted hover:text-ink">
              All projects →
            </TransitionLink>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {relatedSpaces.map((space) => (
              <TransitionLink key={space.slug} href={`/spaces/${space.slug}`} className="group block">
                <div className="relative aspect-[16/10] w-full overflow-hidden border-[3px] border-black-q/20 group-hover:border-black-q bg-mist-deep mb-3 transition-colors">
                  <PreviewImage
                    src={space.heroImage}
                    alt={space.title}
                    cropMode={space.cropMode}
                    objectPosition={space.objectPosition}
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <h3 className="type-card text-ink group-hover:text-grain transition-colors">
                  {space.title}
                </h3>
                <p className="type-mono text-ink-muted mt-1">{space.scope}</p>
              </TransitionLink>
            ))}
          </div>
        </section>
      )}

      {/* Related Pieces Carousel */}
      {relatedProducts.length > 0 && (
        <section className="mt-24 pt-14 border-t border-[var(--q-line)]">
          <h2 className="type-h2 text-ink mb-8">Related pieces</h2>
          <DragCarousel ariaLabel="Related pieces">
            {relatedProducts.map((rel) => (
              <div key={rel.slug} className="w-[72vw] sm:w-[42vw] lg:w-[28vw] shrink-0 snap-start">
                <ProductCard product={rel} sizes="(max-width: 768px) 72vw, 28vw" />
              </div>
            ))}
          </DragCarousel>
        </section>
      )}

      {/* Mobile Sticky PDP Inquiry Bar */}
      <AnimatePresence>
        {showStickyBar && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-0 left-0 right-0 z-40 border-t border-[var(--q-line)] bg-paper/95 backdrop-blur-sm px-4 py-3 lg:hidden"
            style={{ paddingBottom: 'calc(12px + env(safe-area-inset-bottom))' }}
          >
            <div className="flex items-center justify-between gap-2.5">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-ink">{product.name}</p>
                <p className="truncate type-mono text-ink-muted">{activeFinish.name}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleAddToQuote}
                  className="inline-flex min-h-[44px] items-center justify-center border border-black-q px-3 type-label text-ink cursor-pointer"
                >
                  {alreadyInQuote ? `Quote (${items.length})` : '+ Quote'}
                </button>
                <button
                  type="button"
                  onClick={handleAskOnMessenger}
                  className="btn-primary inline-flex min-h-[44px] items-center justify-center gap-1.5 px-4 type-label cursor-pointer"
                >
                  <MessengerIcon className="h-4 w-4" />
                  <span>Ask</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lightbox Zoom Modal */}
      <AnimatePresence>
        {zoomSrc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomSrc(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black-q/95 p-4 sm:p-10"
            role="dialog"
            aria-modal="true"
            aria-label="Enlarged product image"
          >
            <button
              type="button"
              onClick={() => setZoomSrc(null)}
              aria-label="Close zoom view"
              className="absolute top-6 right-6 inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-paper border border-[var(--q-line-dark)] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="relative h-[80vh] w-full max-w-5xl overflow-hidden">
              <PreviewImage src={zoomSrc} alt={product.name} cropMode="clean" sizes="90vw" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
