'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { CategoryDefinition } from '@/types/catalog';
import { PreviewImage } from '@/components/ui/PreviewImage';
import { TransitionLink } from '@/components/motion/TransitionLink';
import { EASE_SETTLE } from '@/components/ui/MotionPrimitives';

interface FocusProductSliderProps {
  categories: CategoryDefinition[];
}

/**
 * Center-mode snap carousel with native mobile swipe physics and 1:1 PC drag:
 * - Restyled for QUADROS with crisp black frames, diamond index badge, and Michroma tags.
 */
export function FocusProductSlider({ categories }: FocusProductSliderProps) {
  const count = categories.length;
  const trackRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(count > 2 ? 1 : 0);
  const activeRef = useRef(count > 2 ? 1 : 0);
  const rafRef = useRef<number | null>(null);

  const dragRef = useRef({
    active: false,
    startX: 0,
    scrollLeft: 0,
    moved: false,
    lastX: 0,
    lastTime: 0,
    velocity: 0,
  });

  const applyFrameTransforms = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const trackRect = track.getBoundingClientRect();
    const trackCenter = trackRect.left + trackRect.width / 2;

    let closestIdx = activeRef.current;
    let closestDist = Infinity;

    slideRefs.current.forEach((el, idx) => {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const slideCenter = rect.left + rect.width / 2;
      const distPx = Math.abs(slideCenter - trackCenter);
      const norm = Math.min(distPx / Math.max(rect.width, 1), 1.35);

      const scale = 1 - Math.min(norm, 1) * 0.12;
      const opacity = 1 - Math.min(norm, 1) * 0.38;

      el.style.transform = `scale3d(${scale.toFixed(4)}, ${scale.toFixed(4)}, 1)`;
      el.style.opacity = opacity.toFixed(3);

      if (distPx < closestDist) {
        closestDist = distPx;
        closestIdx = idx;
      }
    });

    if (closestIdx !== activeRef.current) {
      activeRef.current = closestIdx;
      setActiveIndex(closestIdx);
    }
  }, []);

  const scheduleUpdate = useCallback(() => {
    if (rafRef.current !== null) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      applyFrameTransforms();
    });
  }, [applyFrameTransforms]);

  const scrollToSlide = useCallback((index: number, behavior: ScrollBehavior = 'smooth') => {
    const track = trackRef.current;
    const target = slideRefs.current[index];
    if (!track || !target) return;
    const left = target.offsetLeft - track.clientWidth / 2 + target.clientWidth / 2;
    track.scrollTo({ left, behavior });
  }, []);

  useEffect(() => {
    const initial = count > 2 ? 1 : 0;
    scrollToSlide(initial, 'instant');
    applyFrameTransforms();
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    return () => {
      window.removeEventListener('resize', scheduleUpdate);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [count, scrollToSlide, applyFrameTransforms, scheduleUpdate]);

  const prev = () => scrollToSlide((activeIndex - 1 + count) % count);
  const next = () => scrollToSlide((activeIndex + 1) % count);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    e.preventDefault();
    const track = trackRef.current;
    if (!track) return;
    track.setPointerCapture(e.pointerId);
    track.style.scrollSnapType = 'none';
    dragRef.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: track.scrollLeft,
      moved: false,
      lastX: e.clientX,
      lastTime: performance.now(),
      velocity: 0,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const track = trackRef.current;
    if (!track) return;
    const dx = e.clientX - dragRef.current.startX;
    if (Math.abs(dx) > 5) dragRef.current.moved = true;

    const now = performance.now();
    const dt = Math.max(now - dragRef.current.lastTime, 1);
    dragRef.current.velocity = (e.clientX - dragRef.current.lastX) / dt;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastTime = now;

    track.scrollLeft = dragRef.current.scrollLeft - dx;
  };

  const endPointerDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    const track = trackRef.current;
    if (!track) return;
    if (track.hasPointerCapture(e.pointerId)) {
      track.releasePointerCapture(e.pointerId);
    }

    const v = dragRef.current.velocity;
    let targetIdx = activeRef.current;
    if (Math.abs(v) > 0.35) {
      targetIdx = v < 0 ? Math.min(count - 1, targetIdx + 1) : Math.max(0, targetIdx - 1);
    }
    track.style.scrollSnapType = 'x mandatory';
    scrollToSlide(targetIdx, 'smooth');
  };

  const onClickCapture = (e: React.MouseEvent) => {
    if (dragRef.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      dragRef.current.moved = false;
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      next();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prev();
    }
  };

  const activeCategory = categories[activeIndex] ?? categories[0];
  const progressPct = ((activeIndex + 1) / Math.max(count, 1)) * 100;

  if (!activeCategory) return null;

  return (
    <div
      className="select-none pb-4 md:pb-0"
      role="region"
      aria-label="Featured furniture categories"
      tabIndex={0}
      onKeyDown={onKeyDown}
    >
      <div
        ref={trackRef}
        onScroll={scheduleUpdate}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endPointerDrag}
        onPointerCancel={endPointerDrag}
        onDragStart={(e) => e.preventDefault()}
        onClickCapture={onClickCapture}
        className="no-scrollbar -mx-4 sm:-mx-8 lg:-mx-12 flex items-center gap-3 sm:gap-6 overflow-x-auto snap-x snap-mandatory py-4 px-[17vw] sm:px-[28vw] lg:px-[34vw] cursor-grab active:cursor-grabbing"
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        {categories.map((cat, idx) => {
          const isCenter = idx === activeIndex;
          const badgeNum = String(idx + 1).padStart(2, '0');
          return (
            <div
              key={cat.slug}
              ref={(el) => {
                slideRefs.current[idx] = el;
              }}
              className="snap-center shrink-0 w-[66vw] sm:w-[44vw] lg:w-[32vw] max-w-[460px] aspect-[4/5] will-change-transform"
            >
              {isCenter ? (
                <TransitionLink
                  href={`/products/category/${cat.slug}`}
                  draggable={false}
                  onDragStart={(e) => e.preventDefault()}
                  className="group relative block h-full w-full overflow-hidden border-[4px] border-black-q bg-charcoal focus-visible:outline-2 focus-visible:outline-grain focus-visible:outline-offset-4"
                >
                  <div className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]">
                    <PreviewImage
                      src={cat.previewImage}
                      alt={cat.name}
                      cropMode={cat.cropMode}
                      objectPosition={cat.imagePosition}
                      sizes="(max-width: 640px) 66vw, (max-width: 1024px) 44vw, 32vw"
                    />
                  </div>
                  {/* Diamond index badge */}
                  <div
                    className="absolute top-4 left-4 h-9 w-9 rotate-45 bg-black-q border border-ash-q/40 flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <span className="-rotate-45 font-display text-[10px] text-paper">
                      {badgeNum}
                    </span>
                  </div>
                  {/* Made to order chip */}
                  <span className="absolute bottom-4 left-4 bg-black-q/90 text-paper px-3 py-1 type-eyebrow text-[9px] tracking-[0.2em]">
                    MADE TO ORDER
                  </span>
                </TransitionLink>
              ) : (
                <button
                  type="button"
                  draggable={false}
                  onDragStart={(e) => e.preventDefault()}
                  onClick={() => scrollToSlide(idx, 'smooth')}
                  aria-label={`Focus ${cat.name}`}
                  className="group relative block h-full w-full overflow-hidden border-[3px] border-black-q/70 bg-charcoal cursor-pointer"
                >
                  <div className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]">
                    <PreviewImage
                      src={cat.previewImage}
                      alt={cat.name}
                      cropMode={cat.cropMode}
                      objectPosition={cat.imagePosition}
                      sizes="(max-width: 640px) 60vw, 28vw"
                    />
                  </div>
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Hairline Progress & Arrow Controls (directly below track, clear of mobile thumb nav) */}
      <div className="mx-auto mt-5 flex max-w-[540px] items-center gap-4">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous category"
          className="btn-icon group inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center border border-[var(--q-line)] bg-paper text-ink cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
        </button>

        <div className="flex flex-1 items-center gap-3">
          <div className="relative h-px flex-1 bg-[var(--q-line)]" aria-hidden="true">
            <div
              className="absolute top-0 left-0 h-px bg-grain transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <span className="type-mono text-ink-muted shrink-0 text-xs">
            {String(activeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          </span>
        </div>

        <button
          type="button"
          onClick={next}
          aria-label="Next category"
          className="btn-icon group inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center border border-[var(--q-line)] bg-paper text-ink cursor-pointer"
        >
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </button>
      </div>

      {/* Active Slide Caption + View All Furniture Button */}
      <div className="mx-auto max-w-[540px] pt-6 text-center space-y-2">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.slug}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: EASE_SETTLE }}
            className="space-y-2"
          >
            <p className="type-eyebrow text-[10px] text-grain">{activeCategory.name}</p>
            <h3 className="type-card text-ink">{activeCategory.name}</h3>
            <p className="text-sm text-ink-muted">{activeCategory.shortNote}</p>
          </motion.div>
        </AnimatePresence>

        <div className="pt-3">
          <TransitionLink
            href="/products"
            className="btn-primary inline-flex min-h-[48px] items-center justify-center px-7 type-label"
          >
            Browse all furniture
          </TransitionLink>
        </div>
      </div>
    </div>
  );
}
