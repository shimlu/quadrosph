'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import type { Product } from '@/types/catalog';
import { PreviewImage } from '@/components/ui/PreviewImage';
import { formatPrice } from '@/lib/format';

interface ProductCardProps {
  product: Product;
  sizes?: string;
}

/**
 * Image-led catalog card:
 * - Zero buttons on card (whole card is a single semantic <Link>)
 * - Hovering on desktop crossfades to secondary image if available
 * - Shared-element layoutId for card -> PDP image morph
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
    <Link
      href={`/products/${product.slug}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group block active:scale-[0.99] transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-narra focus-visible:outline-offset-4"
    >
      <motion.div
        layoutId={`product-hero-${product.slug}`}
        transition={{ duration: 0.55, ease: [0.65, 0, 0.35, 1] }}
        className="relative aspect-[4/5] w-full overflow-hidden bg-limestone-soft"
      >
        <div className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]">
          <PreviewImage
            src={primaryImage.src}
            alt={primaryImage.alt}
            cropMode={primaryImage.cropMode}
            sizes={sizes}
          />
        </div>

        {secondaryImage && (
          <div
            className={`absolute inset-0 transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035] ${
              hovered ? 'opacity-100' : 'opacity-0'
            }`}
            aria-hidden="true"
          >
            <PreviewImage
              src={secondaryImage.src}
              alt=""
              cropMode={secondaryImage.cropMode}
              sizes={sizes}
            />
          </div>
        )}
      </motion.div>

      <div className="pt-3.5 space-y-1">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="type-card text-timber group-hover:text-narra transition-colors duration-200">
            {product.name}
          </h3>
          <span
            className="type-mono text-narra opacity-0 -translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
            aria-hidden="true"
          >
            →
          </span>
        </div>
        <p className="type-mono text-ash">
          {product.collection}
          {product.dimensions.customizable ? ' · Custom sizing' : ''}
        </p>
        <p className="type-mono text-timber">
          {formatPrice(product.price, product.priceCurrency)}
        </p>
      </div>
    </Link>
  );
}
