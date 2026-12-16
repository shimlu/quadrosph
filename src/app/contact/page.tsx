import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { ContactClient } from '@/components/contact/ContactClient';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'DM QUADROS on Messenger, Viber, Instagram, TikTok, or email for a free consult and quote.',
};

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12 pt-32 pb-24">
          <p className="type-mono text-ink-muted">Loading contact…</p>
        </div>
      }
    >
      <ContactClient />
    </Suspense>
  );
}
