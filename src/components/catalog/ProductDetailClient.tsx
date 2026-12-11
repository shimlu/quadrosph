'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';
import type { Product, Space } from '@/types/catalog';
import { CATEGORIES } from '@/data/categories';
import { DESIGNERS } from '@/data/designers';
import { PreviewImage } from '@/components/ui/PreviewImage';
import { DragCarousel } from '@/components/ui/DragCarousel';
import { ProductCard } from '@/components/catalog/ProductCard';
import { useQuote, MAX_QUOTE_ITEMS } from '@/components/providers/QuoteProvider';
import { formatPrice } from '@/lib/format';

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

  const initialFinishId = searchParams.get('finish');
  const defaultFinish =
    product.finishes.find((f) => f.id === initialFinishId) ?? product.finishes[0];

  const [activeFinishId, setActiveFinishId] = useState(defaultFinish.id);
  const [unit, setUnit] = useState<'cm' | 'in'>('cm');
  const [zoomSrc, setZoomSrc] = useState<string | null>(null);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const { items, addItem, hasItem, openDrawer } = useQuote();

  const activeFinish = useMemo(
    () => product.finishes.find((f) => f.id === activeFinishId) ?? product.finishes[0],
    [product.finishes, activeFinishId]
  );

  // Preload sibling finish images on idle so swatch swaps never flash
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

  const formatDim = (cm: number) => {
    if (unit === 'cm') return `${cm} cm`;
    return `${(cm / 2.54).toFixed(1)} in`;
  };

  const wLabel = formatDim(product.dimensions.w);
  const dLabel = formatDim(product.dimensions.d);
  const hLabel = formatDim(product.dimensions.h);

  const categoryDef = CATEGORIES.find((c) => c.slug === product.category);
  const designer = DESIGNERS.find((d) => d.slug === product.designerSlug);

  const alreadyInQuote = hasItem(product.slug, activeFinish.id);
  const quoteFull = !alreadyInQuote && items.length >= MAX_QUOTE_ITEMS;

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
      dimensionsLabel: `${product.dimensions.w} × ${product.dimensions.d} × ${product.dimensions.h} cm`,
    });
    if (res.ok || res.reason === 'limit') {
      openDrawer();
    }
  };

  const primaryButtonLabel = alreadyInQuote
    ? `In Quote — View Quote (${items.length}/${MAX_QUOTE_ITEMS})`
    : quoteFull
      ? `Quote Full (${MAX_QUOTE_ITEMS}/${MAX_QUOTE_ITEMS}) — View Quote`
      : 'Add to Quote';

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
      <nav aria-label="Breadcrumb" className="mb-6 sm:mb-8 type-mono text-ash">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/products" className="hover:text-timber">
              Products
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          {categoryDef && (
            <>
              <li>
                <Link
                  href={`/products/category/${categoryDef.slug}`}
                  className="hover:text-timber"
                >
                  {categoryDef.name}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
            </>
          )}
          <li className="text-timber truncate max-w-[40ch]" aria-current="page">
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
                className="relative aspect-[4/5] w-full shrink-0 snap-center overflow-hidden bg-limestone-soft text-left"
                aria-label={`Zoom ${img.alt}`}
              >
                <PreviewImage
                  src={img.src}
                  alt={img.alt}
                  cropMode={img.cropMode}
                  priority={idx === 0}
                  sizes="100vw"
                />
              </button>
            ))}
          </div>

          {/* Desktop vertical stack with shared-element hero morph & 350ms finish crossfade */}
          <div className="hidden lg:block space-y-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFinish.id}
                initial={{ opacity: 0.25 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.25 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-5"
              >
                {activeFinish.productImages.map((img, idx) => {
                  const Wrapper = idx === 0 ? motion.div : 'div';
                  const wrapperProps =
                    idx === 0
                      ? {
                          layoutId: `product-hero-${product.slug}`,
                          transition: { duration: 0.55, ease: [0.65, 0, 0.35, 1] },
                        }
                      : {};
                  return (
                    <Wrapper
                      key={`${activeFinish.id}-d-${idx}`}
                      {...(wrapperProps as Record<string, unknown>)}
                      className={`group relative w-full overflow-hidden bg-limestone-soft ${
                        idx === 0 ? 'aspect-[4/5]' : 'aspect-[16/10]'
                      }`}
                    >
                      <PreviewImage
                        src={img.src}
                        alt={img.alt}
                        cropMode={img.cropMode}
                        priority={idx === 0}
                        sizes="58vw"
                      />
                      <button
                        type="button"
                        onClick={() => setZoomSrc(img.src)}
                        aria-label={`Zoom image ${idx + 1}`}
                        className="absolute bottom-4 right-4 inline-flex min-h-[44px] min-w-[44px] items-center justify-center bg-basalt/80 text-chalk opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity"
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

        {/* Right 5 Columns: Sticky Product Specs & Actions */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-8">
          <div className="space-y-3 border-b border-[var(--line-hairline)] pb-6">
            <div className="flex items-center justify-between type-mono text-ash">
              <span>{product.collection}</span>
              <span>{product.sku}</span>
            </div>
            <h1 className="type-h2 text-timber">{product.name}</h1>
            <div className="flex flex-wrap items-baseline gap-3 pt-1">
              <span className="font-serif text-xl sm:text-2xl text-timber">
                {formatPrice(product.price, product.priceCurrency)}
              </span>
              {product.priceNote && (
                <span className="type-mono text-ash">{product.priceNote}</span>
              )}
            </div>
            {designer && (
              <p className="type-mono text-ash">
                Crafted by{' '}
                <Link href={`/designers/${designer.slug}`} className="underline underline-offset-4 hover:text-timber">
                  {designer.name}
                </Link>
              </p>
            )}
            <p className="type-body text-timber/90 pt-2">{product.story}</p>
          </div>

          {/* Finish Swatches Grouped by Material */}
          <div className="space-y-4 border-b border-[var(--line-hairline)] pb-6">
            <div className="flex items-baseline justify-between">
              <span className="type-mono text-ash uppercase">Finish &amp; Material</span>
              <span className="text-sm font-medium text-timber">{activeFinish.name}</span>
            </div>

            {Object.entries(groupedFinishes).map(([group, finishes]) => (
              <div key={group} className="space-y-2">
                <p className="type-mono text-ash">{group}</p>
                <div className="flex flex-wrap gap-3" role="radiogroup" aria-label={`${group} finishes`}>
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
                        className={`relative h-12 w-12 overflow-hidden border transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer ${
                          selected
                            ? 'ring-2 ring-narra ring-offset-2 ring-offset-limestone border-narra'
                            : 'border-[var(--line-hairline)] hover:border-timber'
                        }`}
                        style={{ backgroundColor: f.swatchHex }}
                      >
                        <span className="sr-only">{f.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Dimensions & Unit Toggle */}
          <div className="space-y-4 border-b border-[var(--line-hairline)] pb-6">
            <div className="flex items-center justify-between">
              <span className="type-mono text-ash uppercase">Dimensions</span>
              <div className="inline-flex border border-[var(--line-hairline)]" role="group" aria-label="Dimension units">
                {(['cm', 'in'] as const).map((u) => {
                  const isActive = unit === u;
                  return (
                    <button
                      key={u}
                      type="button"
                      onClick={() => setUnit(u)}
                      className={`relative min-h-[36px] px-3 type-mono transition-colors cursor-pointer ${
                        isActive ? 'text-chalk' : 'text-ash hover:text-timber'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="pdp-unit-active"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="absolute inset-0 bg-basalt"
                        />
                      )}
                      <span className="relative z-10 uppercase">{u}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <dl className="grid grid-cols-3 gap-4 type-mono">
              <div>
                <dt className="text-ash">WIDTH</dt>
                <dd className="text-timber mt-0.5">{wLabel}</dd>
              </div>
              <div>
                <dt className="text-ash">DEPTH</dt>
                <dd className="text-timber mt-0.5">{dLabel}</dd>
              </div>
              <div>
                <dt className="text-ash">HEIGHT</dt>
                <dd className="text-timber mt-0.5">{hLabel}</dd>
              </div>
              {product.dimensions.seatH && (
                <div>
                  <dt className="text-ash">SEAT H</dt>
                  <dd className="text-timber mt-0.5">{formatDim(product.dimensions.seatH)}</dd>
                </div>
              )}
            </dl>
          </div>

          {/* Lead Time & Care */}
          <div className="space-y-4 border-b border-[var(--line-hairline)] pb-6 text-sm">
            <div className="flex justify-between gap-4">
              <span className="type-mono text-ash">LEAD TIME</span>
              <span className="text-timber">
                {product.leadTime.min}–{product.leadTime.max} {product.leadTime.unit} (made to order)
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="type-mono text-ash">CUSTOM SIZING</span>
              <span className="text-timber">
                {product.dimensions.customizable ? 'Available upon brief' : 'Fixed'}
              </span>
            </div>
            <div className="pt-1">
              <span className="type-mono text-ash block mb-1">CARE</span>
              <p className="text-ash">{product.care}</p>
            </div>
          </div>

          {/* Primary Action: Add to Quote (Max 5) */}
          <div className="space-y-3">
            <button
              type="button"
              onClick={handleAddToQuote}
              className="btn-primary flex w-full min-h-[52px] items-center justify-center type-label cursor-pointer"
            >
              {primaryButtonLabel}
            </button>
            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={openDrawer}
                className="type-label inline-flex min-h-[44px] items-center text-ash hover:text-timber transition-colors cursor-pointer"
              >
                View Quote ({items.length}/{MAX_QUOTE_ITEMS}) →
              </button>
              <Link
                href="/showroom"
                className="type-label inline-flex min-h-[44px] items-center text-ash hover:text-timber transition-colors"
              >
                Book a showroom visit →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Seen In Spaces */}
      {relatedSpaces.length > 0 && (
        <section className="mt-24 pt-14 border-t border-[var(--line-hairline)]">
          <div className="flex items-baseline justify-between mb-8">
            <h2 className="type-h2 text-timber">Seen in spaces</h2>
            <Link href="/spaces" className="type-label text-ash hover:text-timber">
              All spaces →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {relatedSpaces.map((space) => (
              <Link key={space.slug} href={`/spaces/${space.slug}`} className="group block">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-limestone-soft mb-3">
                  <PreviewImage
                    src={space.heroImage}
                    alt={space.title}
                    cropMode={space.cropMode}
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <h3 className="type-card text-timber group-hover:text-narra transition-colors">
                  {space.title}
                </h3>
                <p className="type-mono text-ash mt-1">{space.location}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Related Pieces Carousel */}
      {relatedProducts.length > 0 && (
        <section className="mt-24 pt-14 border-t border-[var(--line-hairline)]">
          <h2 className="type-h2 text-timber mb-8">Related pieces</h2>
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
            className="fixed bottom-0 left-0 right-0 z-40 border-t border-[var(--line-hairline)] bg-limestone/95 backdrop-blur-sm px-4 py-3 lg:hidden"
            style={{ paddingBottom: 'calc(12px + env(safe-area-inset-bottom))' }}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-timber">{product.name}</p>
                <p className="truncate type-mono text-ash">{activeFinish.name}</p>
              </div>
              <button
                type="button"
                onClick={handleAddToQuote}
                className="shrink-0 inline-flex min-h-[44px] items-center justify-center bg-basalt px-4 type-label text-chalk"
              >
                {alreadyInQuote ? `View Quote (${items.length})` : 'Add to Quote'}
              </button>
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
            className="fixed inset-0 z-50 flex items-center justify-center bg-basalt/95 p-4 sm:p-10"
            role="dialog"
            aria-modal="true"
            aria-label="Enlarged product image"
          >
            <button
              type="button"
              onClick={() => setZoomSrc(null)}
              aria-label="Close zoom view"
              className="absolute top-6 right-6 inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-chalk border border-[var(--line-hairline-dark)]"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="relative h-[80vh] w-full max-w-5xl overflow-hidden">
              <PreviewImage src={zoomSrc} alt={product.name} cropMode="wood-framed" sizes="90vw" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
