'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import type { Product } from '@/types/catalog';
import { PreviewImage } from '@/components/ui/PreviewImage';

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
      className="group block focus-visible:outline-2 focus-visible:outline-narra focus-visible:outline-offset-4"
    >
      <motion.div
        layoutId={`product-hero-${product.slug}`}
        transition={{ duration: 0.55, ease: [0.65, 0, 0.35, 1] }}
        className="relative aspect-[4/5] w-full overflow-hidden bg-limestone-soft"
      >
        <PreviewImage
          src={primaryImage.src}
          alt={primaryImage.alt}
          cropMode={primaryImage.cropMode}
          sizes={sizes}
        />

        {secondaryImage && (
          <div
            className={`absolute inset-0 transition-opacity duration-350 ease-[cubic-bezier(0.16,1,0.3,1)] ${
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
        </div>
        <p className="type-mono text-ash">
          {product.collection}
          {product.dimensions.customizable ? ' · Custom sizing' : ''}
        </p>
      </div>
    </Link>
  );
}
