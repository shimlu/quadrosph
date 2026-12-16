import React from 'react';
import type { Metadata } from 'next';
import { isAdminAuthenticated, isAdminConfigured } from '@/lib/adminAuth';
import { getAllProducts } from '@/lib/productStore';
import { AdminDashboardClient } from '@/components/admin/AdminDashboardClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'QUADROS Admin',
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage() {
  const authenticated = await isAdminAuthenticated();
  const adminConfigured = isAdminConfigured();
  const initialProducts = authenticated ? await getAllProducts() : [];

  return (
    <AdminDashboardClient
      initialAuthenticated={authenticated}
      adminConfigured={adminConfigured}
      initialProducts={initialProducts}
    />
  );
}
