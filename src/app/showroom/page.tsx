import React from 'react';
import type { Metadata } from 'next';
import { ShowroomClient } from '@/components/showroom/ShowroomClient';

export const metadata: Metadata = {
  title: 'Showroom',
  description:
    'Visit the showroom to inspect solid hardwood slabs, joinery, and finish samples in daylight.',
};

export default function ShowroomPage() {
  return <ShowroomClient />;
}

