import type { MetadataRoute } from 'next';
import { PRODUCTS } from '@/data/products';
import { CATEGORIES } from '@/data/categories';
import { SPACES } from '@/data/spaces';
import { DESIGNERS } from '@/data/designers';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://example.com'; // [[TBD: final production domain]]

  const staticRoutes = [
    '',
    '/products',
    '/spaces',
    '/materials',
    '/designers',
    '/commission',
    '/showroom',
    '/contact',
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
  }));

  const categoryRoutes = CATEGORIES.map((c) => ({
    url: `${base}/products/category/${c.slug}`,
    lastModified: new Date(),
  }));

  const productRoutes = PRODUCTS.map((p) => ({
    url: `${base}/products/${p.slug}`,
    lastModified: new Date(),
  }));

  const spaceRoutes = SPACES.map((s) => ({
    url: `${base}/spaces/${s.slug}`,
    lastModified: new Date(),
  }));

  const designerRoutes = DESIGNERS.map((d) => ({
    url: `${base}/designers/${d.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...categoryRoutes, ...productRoutes, ...spaceRoutes, ...designerRoutes];
}

