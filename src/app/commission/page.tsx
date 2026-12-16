import React from 'react';
import type { Metadata } from 'next';
import { CommissionClient } from '@/components/commission/CommissionClient';

export const metadata: Metadata = {
  title: 'Custom Order — Free Consult & Quote',
  description:
    'Send your custom furniture measurements, room type, and wood preference to QUADROS for a free consult and quote.',
};

export default function CommissionPage() {
  return <CommissionClient />;
}
