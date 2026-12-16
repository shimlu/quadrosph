'use client';

import React, { useEffect, useState, useCallback, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { DiagonalWipe } from '@/components/motion/DiagonalWipe';
import { PreviewImage } from '@/components/ui/PreviewImage';
import { MessengerIcon } from '@/components/brand/SocialIcons';
import { copyAndOpenMessenger } from '@/lib/messaging';
import { EASE_SETTLE } from '@/components/ui/MotionPrimitives';

type BuildCategory = 'All' | 'Dining' | 'Bed Frames' | 'Doors' | 'Upholstery';

interface BuildPhoto {
  id: string;
  category: Exclude<BuildCategory, 'All'>;
  title: string;
  src: string;
  alt: string;
  aspect: string;
  objectPosition?: string;
}

const FILTERS: BuildCategory[] = ['All', 'Dining', 'Bed Frames', 'Doors', 'Upholstery'];

const BUILDS: BuildPhoto[] = [
  {
    id: 'build-live-edge-set',
    category: 'Dining',
    title: 'Live-Edge Slab Table & Curved Armchairs',
    src: '/images/quadros/dining-sets/live-edge-dining-set-curved-armchairs.jpg',
    alt: 'Live-edge solid wood dining table with curved armchairs outdoors',
    aspect: 'aspect-[4/5]',
  },
  {
    id: 'build-pivot-storefront',
    category: 'Doors',
    title: 'Storefront Wood Pivot Door & Soffit',
    src: '/images/quadros/panel-doors/pivot-panel-door-storefront.jpg',
    alt: 'Custom horizontal-grooved wood pivot door inside black steel storefront',
    aspect: 'aspect-[4/5]',
    objectPosition: '58% 42%',
  },
  {
    id: 'build-curved-velvet',
    category: 'Upholstery',
    title: 'Serpentine Three-Tier Velvet Sofa',
    src: '/images/quadros/upholstery/curved-velvet-lounge-sofa.jpg',
    alt: 'Custom curved blush velvet lounge sofa in commercial salon',
    aspect: 'aspect-[4/5]',
  },
  {
    id: 'build-bunk-bed',
    category: 'Bed Frames',
    title: 'Solid Wood Double-Deck Bunk & Single Bed',
    src: '/images/quadros/bed-frames/solid-wood-bunk-bed-golden-hour.jpg',
    alt: 'Solid wood double-deck bunk bed frame photographed outdoors',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'build-fluted-dining',
    category: 'Dining',
    title: 'Fluted Pedestal Dining Table (10-Seater)',
    src: '/images/quadros/dining-sets/fluted-pedestal-dining-set-terracotta.jpg',
    alt: 'Fluted cylindrical pedestal dining table paired with terracotta chairs',
    aspect: 'aspect-[4/5]',
  },
  {
    id: 'build-fluted-arch-doors',
    category: 'Doors',
    title: 'Carved Fluted Arch Double Doors',
    src: '/images/quadros/panel-doors/carved-fluted-arch-double-doors.jpg',
    alt: 'Pair of carved wooden doors featuring opposing curved fluted arcs',
    aspect: 'aspect-[4/5]',
  },
  {
    id: 'build-storage-bed',
    category: 'Bed Frames',
    title: 'Storage Headboard Platform Bed',
    src: '/images/quadros/bed-frames/storage-headboard-platform-bed-slats.jpg',
    alt: 'Platform bed with partitioned headboard storage and solid wood slats',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'build-grid-sectional',
    category: 'Upholstery',
    title: 'Channel-Grid Tufted L-Sectional',
    src: '/images/quadros/upholstery/grid-tufted-l-sectional-sofa.jpg',
    alt: 'Grid-tufted L-shaped sectional sofa with chaise lounge',
    aspect: 'aspect-[4/5]',
  },
  {
    id: 'build-slat-pivot',
    category: 'Doors',
    title: 'Vertical Slatted Pivot Door & Black Pull',
    src: '/images/quadros/panel-doors/fluted-slat-pivot-door-black-pull.jpg',
    alt: 'Vertical slatted solid timber pivot door with matte black bar handle in workshop',
    aspect: 'aspect-[4/5]',
  },
  {
    id: 'build-trestle-8',
    category: 'Dining',
    title: 'Eight-Seater Trestle Dining Set',
    src: '/images/quadros/dining-sets/solid-wood-dining-set-8-seater-indoor.jpg',
    alt: 'Eight-seater solid wood dining table with curved armchairs indoors',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'build-boucle-chair',
    category: 'Upholstery',
    title: 'Channel-Ribbed Bouclé Barrel Chair',
    src: '/images/quadros/upholstery/boucle-channel-lounge-chair-closeup.jpg',
    alt: 'Ivory channel-ribbed bouclé barrel accent chair with matching pillow',
    aspect: 'aspect-[4/5]',
  },
  {
    id: 'build-raised-doors',
    category: 'Doors',
    title: 'Blonde Raised-Panel Double Doors',
    src: '/images/quadros/panel-doors/blonde-raised-panel-double-doors-installed.jpg',
    alt: 'Installed three-panel blonde solid wood double doors with brass lever hardware',
    aspect: 'aspect-[4/5]',
  },
];

export function RecentBuildsGallery() {
  const shouldReduce = useReducedMotion();
  const [filter, setFilter] = useState<BuildCategory>('All');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const touchStartX = useRef<number | null>(null);

  const visibleBuilds =
    filter === 'All' ? BUILDS : BUILDS.filter((b) => b.category === filter);

  const selectedIndex = visibleBuilds.findIndex((b) => b.id === selectedId);
  const selectedBuild = selectedIndex >= 0 ? visibleBuilds[selectedIndex] : null;

  const stepLightbox = useCallback(
    (delta: number) => {
      if (selectedIndex < 0 || visibleBuilds.length === 0) return;
      const nextIdx = (selectedIndex + delta + visibleBuilds.length) % visibleBuilds.length;
      setSelectedId(visibleBuilds[nextIdx].id);
    },
    [selectedIndex, visibleBuilds]
  );

  useEffect(() => {
    if (!selectedBuild) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedId(null);
      if (e.key === 'ArrowRight') stepLightbox(1);
      if (e.key === 'ArrowLeft') stepLightbox(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedBuild, stepLightbox]);

  return (
    <section className="bg-paper text-ink py-20 sm:py-28 border-b border-[var(--q-line)]">
      <div className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12">
        {/* Section Header & Filter Chips */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[var(--q-line)]">
          <div className="space-y-3">
            <p className="type-eyebrow text-ink-muted">Recent Builds</p>
            <h2 className="type-h2 text-ink">Straight from our workshop &amp; installs.</h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter recent builds">
            {FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(cat)}
                  className={`relative min-h-[44px] px-4 type-label border transition-colors cursor-pointer ${
                    active
                      ? 'text-paper border-black-q'
                      : 'border-[var(--q-line)] bg-mist text-ink-muted hover:text-ink hover:border-black-q'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="recent-builds-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 bg-black-q"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Masonry-feel Reflowing Grid */}
        <motion.div
          layout
          className="pt-10 columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          <AnimatePresence mode="popLayout">
            {visibleBuilds.map((build) => (
              <motion.div
                key={build.id}
                layout
                initial={shouldReduce ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={shouldReduce ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35, ease: EASE_SETTLE }}
                className="break-inside-avoid"
              >
                <DiagonalWipe>
                  <button
                    type="button"
                    onClick={() => setSelectedId(build.id)}
                    className="group relative block w-full text-left border-[3px] border-black-q/15 hover:border-black-q bg-mist transition-colors duration-300 cursor-pointer overflow-hidden"
                  >
                    <motion.div
                      layoutId={shouldReduce ? undefined : `build-card-${build.id}`}
                      className={`relative ${build.aspect} w-full overflow-hidden bg-charcoal`}
                    >
                      <div className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]">
                        <PreviewImage
                          src={build.src}
                          alt={build.alt}
                          objectPosition={build.objectPosition}
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                      </div>
                      <span className="absolute top-3 left-3 bg-black-q/85 text-paper px-2.5 py-1 type-eyebrow text-[9px] tracking-[0.2em]">
                        {build.category}
                      </span>
                    </motion.div>

                    <div className="flex items-center justify-between gap-3 p-4 bg-paper">
                      <h3 className="text-sm font-medium text-ink group-hover:text-grain transition-colors">
                        {build.title}
                      </h3>
                      <span className="type-mono text-ink-muted shrink-0">Zoom ↗</span>
                    </div>
                  </button>
                </DiagonalWipe>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Shared-Element Lightbox */}
      <AnimatePresence>
        {selectedBuild && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedId(null)}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
              const dx = endX - touchStartX.current;
              if (Math.abs(dx) > 45) {
                stepLightbox(dx < 0 ? 1 : -1);
              }
              touchStartX.current = null;
            }}
            role="dialog"
            aria-modal="true"
            aria-label={selectedBuild.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black-q/92 p-4 sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-charcoal border-[3px] border-paper/20 text-paper overflow-hidden"
            >
              <div className="flex items-center justify-between border-b border-[var(--q-line-dark)] px-4 sm:px-6 py-3.5">
                <div className="min-w-0 pr-3">
                  <p className="type-eyebrow text-[9px] text-grain-light">
                    {selectedBuild.category}
                  </p>
                  <p className="text-sm sm:text-base font-medium text-paper truncate">
                    {selectedBuild.title}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => stepLightbox(-1)}
                    aria-label="Previous build photo"
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[var(--q-line-dark)] text-paper hover:bg-black-q cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepLightbox(1)}
                    aria-label="Next build photo"
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[var(--q-line-dark)] text-paper hover:bg-black-q cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedId(null)}
                    aria-label="Close lightbox"
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[var(--q-line-dark)] text-paper hover:bg-black-q cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <motion.div
                layoutId={shouldReduce ? undefined : `build-card-${selectedBuild.id}`}
                className="relative h-[56vh] sm:h-[65vh] w-full bg-black-q"
              >
                <PreviewImage
                  src={selectedBuild.src}
                  alt={selectedBuild.alt}
                  objectPosition={selectedBuild.objectPosition}
                  sizes="90vw"
                />
              </motion.div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 sm:px-6 py-4 bg-black-q border-t border-[var(--q-line-dark)]">
                <p className="type-mono text-ash-q text-xs">
                  {selectedIndex + 1} / {visibleBuilds.length} · Use arrow keys or swipe
                </p>
                <button
                  type="button"
                  onClick={() =>
                    void copyAndOpenMessenger(
                      `Hi QUADROS! I'd like to ask about this build: ${selectedBuild.title}`
                    )
                  }
                  className="btn-primary-light inline-flex min-h-[44px] items-center justify-center gap-2 px-5 type-label cursor-pointer"
                >
                  <MessengerIcon className="h-4 w-4" />
                  <span>Ask about this build</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
