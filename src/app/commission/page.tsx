import React from 'react';
import type { Metadata } from 'next';
import { CommissionClient } from '@/components/commission/CommissionClient';

export const metadata: Metadata = {
  title: 'Bespoke Commission',
  description:
    'Commission custom-sized dining slabs, modular wall cabinetry, and solid architectural doors.',
};

export default function CommissionPage() {
  return <CommissionClient />;
}

