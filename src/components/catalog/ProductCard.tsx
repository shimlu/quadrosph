'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import type { Product } from '@/types/catalog';
import { PreviewImage } from '@/components/ui/PreviewImage';
import { BevelHover } from '@/components/motion/BevelHover';
import { TransitionLink } from '@/components/motion/TransitionLink';
import { formatPrice } from '@/lib/format';

interface ProductCardProps {
  product: Product;
  sizes?: string;
}

/**
 * QUADROS catalog card:
 * - Black-frame + isometric bevel hover
 * - "Made to order" chip
 * - Desktop secondary photo crossfade
 */
export function ProductCard({
  product,
  sizes = '(max-width: 768px) 50vw, 33vw',
}: ProductCardProps) {
  const [hovered, setHovered] = useState(false);
  const primaryFinish = product.finishes[0];
  const primaryImage = primaryFinish?.productImages[0];
  const secondaryImage =
    primaryFinish?.productImages[1] ?? product.finishes[1]?.productImages[0];

  if (!primaryImage) return null;

  return (
    <TransitionLink
      href={`/products/${product.slug}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group block active:scale-[0.99] transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-grain focus-visible:outline-offset-4"
    >
      <BevelHover>
        <motion.div
          layoutId={`product-hero-${product.slug}`}
          transition={{ duration: 0.55, ease: [0.65, 0, 0.35, 1] }}
          className="relative aspect-[4/5] w-full overflow-hidden bg-mist-deep"
        >
          <div className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]">
            <PreviewImage
              src={primaryImage.src}
              alt={primaryImage.alt}
              cropMode={primaryImage.cropMode}
              objectPosition={primaryImage.objectPosition}
              sizes={sizes}
            />
          </div>

          {secondaryImage && (
            <div
              className={`absolute inset-0 transition-opacity duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                hovered ? 'opacity-100' : 'opacity-0'
              }`}
              aria-hidden="true"
            >
              <PreviewImage
                src={secondaryImage.src}
                alt=""
                cropMode={secondaryImage.cropMode}
                objectPosition={secondaryImage.objectPosition}
                sizes={sizes}
              />
            </div>
          )}

          <span className="absolute top-3 left-3 bg-black-q/90 text-paper px-2.5 py-1 type-eyebrow text-[9px] tracking-[0.2em]">
            MADE TO ORDER
          </span>
        </motion.div>
      </BevelHover>

      <div className="pt-4 space-y-1">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="type-card text-ink group-hover:text-grain transition-colors duration-200">
            {product.name}
          </h3>
          <span
            className="type-mono text-grain opacity-0 -translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
            aria-hidden="true"
          >
            →
          </span>
        </div>
        <p className="type-mono text-ink-muted">
          {product.collection}
          {product.dimensions.customizable ? ' · Made to your measurements' : ''}
        </p>
        <p className="type-mono text-ink">
          {formatPrice(product.price, product.priceCurrency, product.priceNote)}
        </p>
      </div>
    </TransitionLink>
  );
}
