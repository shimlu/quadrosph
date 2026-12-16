import React from 'react';
import type { Metadata } from 'next';
import { AboutClient } from '@/components/about/AboutClient';

export const metadata: Metadata = {
  title: 'About — The Workshop',
  description:
    'Passion crafted, precision carved. Learn how QUADROS builds custom solid-wood furniture, doors, upholstery, and modular cabinets.',
};

export default function AboutPage() {
  return <AboutClient />;
}
