import React from 'react';
import type { Metadata } from 'next';
import { ShowroomClient } from '@/components/showroom/ShowroomClient';

export const metadata: Metadata = {
  title: 'Visit & Contact',
  description:
    'Contact QUADROS Woodworks & Custom Furniture on Messenger, Viber, Instagram, TikTok, or email for a free consult and quote.',
};

export default function ShowroomPage() {
  return <ShowroomClient />;
}
