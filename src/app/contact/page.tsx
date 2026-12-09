import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { ContactClient } from '@/components/contact/ContactClient';

export const metadata: Metadata = {
  title: 'Direct Concierge',
  description:
    'Connect directly via WhatsApp or Messenger for pricing, slabs, and custom joinery.',
};

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12 pt-32 pb-24">
          <p className="type-mono text-ash">Loading concierge…</p>
        </div>
      }
    >
      <ContactClient />
    </Suspense>
  );
}

