import fs from 'node:fs/promises';
import path from 'node:path';
import type { Product } from '@/types/catalog';
import { PRODUCTS } from '@/data/products';

const DATA_DIR = path.join(process.cwd(), 'data');
const STORE_PATH = path.join(DATA_DIR, 'products.json');

export function slugifyProduct(input: string): string {
  const cleaned = input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return cleaned || `piece-${Date.now()}`;
}

async function ensureStore(): Promise<void> {
  try {
    await fs.access(STORE_PATH);
  } catch {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(STORE_PATH, JSON.stringify(PRODUCTS, null, 2), 'utf8');
  }
}

export async function getAllProducts(): Promise<Product[]> {
  try {
    await ensureStore();
    const raw = await fs.readFile(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed as Product[];
    }
    return PRODUCTS;
  } catch {
    return PRODUCTS;
  }
}

export async function getProductBySlugFromStore(slug: string): Promise<Product | undefined> {
  const products = await getAllProducts();
  return products.find((p) => p.slug === slug);
}

export async function saveAllProducts(products: Product[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tmpPath = `${STORE_PATH}.tmp`;
  const payload = JSON.stringify(products, null, 2);
  try {
    await fs.writeFile(tmpPath, payload, 'utf8');
    await fs.rename(tmpPath, STORE_PATH);
  } catch {
    await fs.writeFile(STORE_PATH, payload, 'utf8');
  }
}

function makeUniqueSlug(baseSlug: string, existingSlugs: Set<string>): string {
  const normalized = slugifyProduct(baseSlug);
  if (!existingSlugs.has(normalized)) return normalized;
  let counter = 2;
  while (existingSlugs.has(`${normalized}-${counter}`)) {
    counter += 1;
  }
  return `${normalized}-${counter}`;
}

export async function createProduct(product: Product): Promise<Product> {
  const products = await getAllProducts();
  const existingSlugs = new Set(products.map((p) => p.slug));
  const finalSlug = makeUniqueSlug(product.slug || product.name, existingSlugs);
  const created: Product = {
    ...product,
    slug: finalSlug,
  };
  await saveAllProducts([created, ...products]);
  return created;
}

export async function updateProduct(
  originalSlug: string,
  updated: Product
): Promise<Product | null> {
  const products = await getAllProducts();
  const index = products.findIndex((p) => p.slug === originalSlug);
  if (index === -1) return null;

  const otherSlugs = new Set(
    products.filter((_, idx) => idx !== index).map((p) => p.slug)
  );
  const desiredSlug = updated.slug ? slugifyProduct(updated.slug) : originalSlug;
  const finalSlug = otherSlugs.has(desiredSlug)
    ? makeUniqueSlug(desiredSlug, otherSlugs)
    : desiredSlug;

  const nextProduct: Product = {
    ...updated,
    slug: finalSlug,
  };

  const nextList = [...products];
  nextList[index] = nextProduct;
  await saveAllProducts(nextList);
  return nextProduct;
}

export async function deleteProduct(slug: string): Promise<boolean> {
  const products = await getAllProducts();
  const filtered = products.filter((p) => p.slug !== slug);
  if (filtered.length === products.length) return false;
  await saveAllProducts(filtered);
  return true;
}

