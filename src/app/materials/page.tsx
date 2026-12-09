import React from 'react';
import type { Metadata } from 'next';
import { MaterialsClient } from '@/components/materials/MaterialsClient';

export const metadata: Metadata = {
  title: 'Materials & Finishes',
  description:
    'Explore solid hardwood, woven upholstery, and matte steel finishes.',
};

export default function MaterialsPage() {
  return <MaterialsClient />;
}

