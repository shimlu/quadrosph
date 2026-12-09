import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12 pt-36 pb-32 min-h-[70svh] flex flex-col justify-center">
      <p className="type-mono text-ash uppercase mb-3">404</p>
      <h1 className="type-h2 text-timber mb-4">Page not found.</h1>
      <p className="type-body text-ash mb-8">
        The piece or page you are looking for has moved. Return to the full catalog.
      </p>
      <div>
        <Link
          href="/products"
          className="type-label inline-flex min-h-[44px] items-center gap-2 text-timber border-b border-timber pb-1 hover:text-narra hover:border-narra transition-colors"
        >
          <span>Return to products</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}

