import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { isAdminAuthenticated } from '@/lib/adminAuth';
import { createProduct, getAllProducts, slugifyProduct } from '@/lib/productStore';
import { CATEGORIES } from '@/data/categories';
import type { Product } from '@/types/catalog';

function normalizeProductPayload(input: Partial<Product>): Product {
  const name = (input.name ?? '').trim();
  const sku = (input.sku ?? '').trim();
  const category = input.category ?? 'dining-tables';
  const catName =
    CATEGORIES.find((c) => c.slug === category)?.name ?? 'Custom Collection';

  const priceNum =
    typeof input.price === 'number' && Number.isFinite(input.price) && input.price > 0
      ? Math.round(input.price)
      : undefined;

  const finishes =
    Array.isArray(input.finishes) && input.finishes.length > 0
      ? input.finishes
      : [
          {
            id: 'natural-oil',
            name: 'Natural Satin Oil',
            materialGroup: 'Timber' as const,
            swatchImage: '/images/samples/dining-tables.jpg',
            swatchHex: '#7D4624',
            productImages: [
              {
                src: '/images/samples/dining-tables.jpg',
                cropMode: 'clean' as const,
                alt: name || 'Hardwood piece',
              },
            ],
          },
        ];

  return {
    slug: slugifyProduct(input.slug || name || sku),
    sku,
    name,
    collection: (input.collection ?? '').trim() || catName,
    designerSlug: (input.designerSlug ?? '').trim() || 'studio-workshop',
    category,
    story: (input.story ?? '').trim() || 'Handcrafted solid hardwood piece.',
    materials: Array.isArray(input.materials) ? input.materials : ['mahogany'],
    finishes,
    dimensions: {
      w: Number(input.dimensions?.w) || 120,
      d: Number(input.dimensions?.d) || 60,
      h: Number(input.dimensions?.h) || 75,
      ...(input.dimensions?.seatH ? { seatH: Number(input.dimensions.seatH) } : {}),
      customizable: input.dimensions?.customizable ?? true,
    },
    ...(input.weightKg ? { weightKg: Number(input.weightKg) } : {}),
    leadTime: {
      min: Number(input.leadTime?.min) || 5,
      max: Number(input.leadTime?.max) || 7,
      unit: 'weeks',
    },
    indoorOutdoor: input.indoorOutdoor === 'covered-outdoor' ? 'covered-outdoor' : 'indoor',
    care: (input.care ?? '').trim() || 'Wipe with a dry cotton cloth. Avoid standing moisture.',
    downloads:
      Array.isArray(input.downloads) && input.downloads.length > 0
        ? input.downloads
        : [{ label: 'Specification Sheet (PDF)', format: 'PDF', url: null }],
    relatedSpaces: Array.isArray(input.relatedSpaces) ? input.relatedSpaces : [],
    relatedProducts: Array.isArray(input.relatedProducts) ? input.relatedProducts : [],
    featured: Boolean(input.featured),
    isPreviewAsset: input.isPreviewAsset ?? false,
    ...(priceNum !== undefined ? { price: priceNum, priceCurrency: input.priceCurrency || 'PHP' } : {}),
    ...(input.priceNote?.trim() ? { priceNote: input.priceNote.trim() } : {}),
  };
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const products = await getAllProducts();
  return NextResponse.json({ products });
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Partial<Product>;
    if (!body?.name?.trim() || !body?.sku?.trim() || !body?.category) {
      return NextResponse.json(
        { error: 'Name, SKU, and Category are required.' },
        { status: 400 }
      );
    }

    const normalized = normalizeProductPayload(body);
    const created = await createProduct(normalized);
    revalidatePath('/', 'layout');
    return NextResponse.json({ product: created }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Failed to create product' }, { status: 400 });
  }
}

