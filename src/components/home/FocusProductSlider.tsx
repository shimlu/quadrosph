'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { CategoryDefinition } from '@/types/catalog';
import { PreviewImage } from '@/components/ui/PreviewImage';
import { EASE_SETTLE } from '@/components/ui/MotionPrimitives';

interface FocusProductSliderProps {
  categories: CategoryDefinition[];
}

/**
 * Center-mode snap carousel with native mobile swipe/flick physics and 1:1 PC drag:
 * - Mobile: native CSS scroll-snap-type: x mandatory + touch momentum
 * - PC: two-finger trackpad horizontal scroll + 1:1 pointer drag-to-scroll
 * - Zero React re-renders during scroll: scale & opacity are driven via requestAnimationFrame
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

      const scale = 1 - Math.min(norm, 1) * 0.16;
      const opacity = 1 - Math.min(norm, 1) * 0.48;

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
    const left =
      target.offsetLeft - track.clientWidth / 2 + target.clientWidth / 2;
    track.scrollTo({ left, behavior });
  }, []);

  // Center on slide 1 on initial mount so left & right flanking slides are visible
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

  // 1:1 mouse drag-to-scroll on desktop (touch uses native browser swipe)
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

    // Apply gentle flick momentum then re-enable snap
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
  const progressPct = ((activeIndex + 1) / count) * 100;

  return (
    <div
      className="select-none"
      role="region"
      aria-label="Featured product categories"
      tabIndex={0}
      onKeyDown={onKeyDown}
    >
      {/* Native Scroll-Snap Center-Mode Track */}
      <div
        ref={trackRef}
        onScroll={scheduleUpdate}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endPointerDrag}
        onPointerCancel={endPointerDrag}
        onDragStart={(e) => e.preventDefault()}
        onClickCapture={onClickCapture}
        className="no-scrollbar flex items-center gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory py-2 px-[13vw] sm:px-[28vw] lg:px-[34vw] cursor-grab active:cursor-grabbing"
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        {categories.map((cat, idx) => {
          const isCenter = idx === activeIndex;
          return (
            <div
              key={cat.slug}
              ref={(el) => {
                slideRefs.current[idx] = el;
              }}
              className="snap-center shrink-0 w-[74vw] sm:w-[44vw] lg:w-[32vw] max-w-[480px] aspect-[4/5] will-change-transform"
            >
              {isCenter ? (
                <Link
                  href={`/products/category/${cat.slug}`}
                  draggable={false}
                  onDragStart={(e) => e.preventDefault()}
                  className="group block h-full w-full overflow-hidden bg-limestone-soft focus-visible:outline-2 focus-visible:outline-narra focus-visible:outline-offset-4"
                >
                  <div className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]">
                    <PreviewImage
                      src={cat.previewImage}
                      alt={cat.name}
                      cropMode={cat.cropMode}
                      sizes="(max-width: 640px) 74vw, (max-width: 1024px) 44vw, 32vw"
                    />
                  </div>
                </Link>
              ) : (
                <button
                  type="button"
                  draggable={false}
                  onDragStart={(e) => e.preventDefault()}
                  onClick={() => scrollToSlide(idx, 'smooth')}
                  aria-label={`Focus ${cat.name}`}
                  className="group block h-full w-full overflow-hidden bg-limestone-soft cursor-pointer"
                >
                  <div className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]">
                    <PreviewImage
                      src={cat.previewImage}
                      alt={cat.name}
                      cropMode={cat.cropMode}
                      sizes="(max-width: 640px) 60vw, 28vw"
                    />
                  </div>
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Active Slide Caption + View All Products Button */}
      <div className="mx-auto max-w-[520px] pt-6 text-center space-y-2">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.slug}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: EASE_SETTLE }}
            className="space-y-2"
          >
            <h3 className="type-card text-timber">{activeCategory.name}</h3>
            <p className="text-sm text-ash">{activeCategory.shortNote}</p>
          </motion.div>
        </AnimatePresence>

        <div className="pt-3">
          <Link
            href="/products"
            className="btn-primary inline-flex min-h-[48px] items-center justify-center px-7 type-label"
          >
            View all products
          </Link>
        </div>
      </div>

      {/* Hairline Progress & Arrow Controls */}
      <div className="mt-6 flex items-center gap-6">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous category"
            className="btn-icon group inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[var(--line-hairline)] text-timber cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next category"
            className="btn-icon group inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[var(--line-hairline)] text-timber cursor-pointer"
          >
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
        </div>

        <div className="relative h-px flex-1 bg-[rgba(30,25,22,0.14)]" aria-hidden="true">
          <div
            className="absolute top-0 left-0 h-px bg-narra transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <span className="type-mono text-ash shrink-0">
          {String(activeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
        </span>
      </div>
    </div>
  );
}
