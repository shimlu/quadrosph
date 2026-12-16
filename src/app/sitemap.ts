import type { MetadataRoute } from 'next';
import { PRODUCTS } from '@/data/products';
import { CATEGORIES } from '@/data/categories';
import { SPACES } from '@/data/spaces';
import { SITE_BASE_URL } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    '',
    '/products',
    '/spaces',
    '/materials',
    '/about',
    '/commission',
    '/showroom',
    '/contact',
  ].map((route) => ({
    url: `${SITE_BASE_URL}${route}`,
    lastModified: new Date(),
  }));

  const categoryRoutes = CATEGORIES.map((c) => ({
    url: `${SITE_BASE_URL}/products/category/${c.slug}`,
    lastModified: new Date(),
  }));

  const productRoutes = PRODUCTS.map((p) => ({
    url: `${SITE_BASE_URL}/products/${p.slug}`,
    lastModified: new Date(),
  }));

  const spaceRoutes = SPACES.map((s) => ({
    url: `${SITE_BASE_URL}/spaces/${s.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...categoryRoutes, ...productRoutes, ...spaceRoutes];
}
