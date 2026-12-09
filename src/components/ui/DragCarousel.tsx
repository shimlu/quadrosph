'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';

interface DragCarouselProps {
  children: React.ReactNode;
  ariaLabel: string;
  theme?: 'light' | 'dark';
  className?: string;
}

/**
 * Gesture-first horizontal carousel:
 * - Mobile: native scroll-snap-type: x mandatory with momentum
 * - Desktop: pointer drag-to-scroll + keyboard arrow support
 * - Visual indicator: 1px hairline progress bar (no dots, no autoplay)
 */
export function DragCarousel({
  children,
  ariaLabel,
  theme = 'light',
  className = '',
}: DragCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });

  const updateProgress = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setProgress(1);
      return;
    }
    setProgress(Math.min(1, Math.max(0, el.scrollLeft / maxScroll)));
  }, []);

  useEffect(() => {
    updateProgress();
    window.addEventListener('resize', updateProgress);
    return () => window.removeEventListener('resize', updateProgress);
  }, [updateProgress]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const el = trackRef.current;
    if (!el) return;
    dragState.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active) return;
    const el = trackRef.current;
    if (!el) return;
    const dx = e.clientX - dragState.current.startX;
    if (Math.abs(dx) > 4) {
      dragState.current.moved = true;
    }
    el.scrollLeft = dragState.current.scrollLeft - dx;
  };

  const endDrag = () => {
    dragState.current.active = false;
    setIsDragging(false);
  };

  const onClickCapture = (e: React.MouseEvent) => {
    if (dragState.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      dragState.current.moved = false;
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.round(el.clientWidth * 0.72);
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      el.scrollBy({ left: step, behavior: 'smooth' });
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      el.scrollBy({ left: -step, behavior: 'smooth' });
    }
  };

  const trackBg = theme === 'dark' ? 'bg-[rgba(244,242,237,0.16)]' : 'bg-[rgba(30,25,22,0.12)]';
  const fillBg = theme === 'dark' ? 'bg-narra-dark' : 'bg-narra';

  return (
    <div className={className}>
      <div
        ref={trackRef}
        role="region"
        aria-label={ariaLabel}
        tabIndex={0}
        data-lenis-prevent
        onScroll={updateProgress}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onDragStart={(e) => e.preventDefault()}
        onClickCapture={onClickCapture}
        onKeyDown={onKeyDown}
        className={`no-scrollbar flex gap-5 sm:gap-7 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-6 select-none ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {children}
      </div>

      {/* 1px hairline progress track */}
      <div className={`relative h-px w-full ${trackBg}`} aria-hidden="true">
        <div
          className={`absolute top-0 left-0 h-px transition-all duration-150 ${fillBg}`}
          style={{ width: `${Math.max(12, progress * 100)}%` }}
        />
      </div>
    </div>
  );
}
