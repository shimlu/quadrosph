import React from 'react';
import type { Metadata } from 'next';
import { MaterialsClient } from '@/components/materials/MaterialsClient';

export const metadata: Metadata = {
  title: 'Woods & Finishes',
  description:
    'Explore solid hardwood tones, upholstered weaves, cabinet laminates, and matte black steel hardware from QUADROS.',
};

export default function MaterialsPage() {
  return <MaterialsClient />;
}
