import React from 'react';
import { HomeClient } from '@/components/home/HomeClient';
import { getAllProducts } from '@/lib/productStore';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const products = await getAllProducts();
  return <HomeClient products={products} />;
}
