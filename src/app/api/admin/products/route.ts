import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { isAdminAuthenticated } from '@/lib/adminAuth';
import { createProduct, getAllProducts, slugifyProduct } from '@/lib/productStore';
import { CATEGORIES } from '@/data/categories';
import type { Product } from '@/types/catalog';

function normalizeProductPayload(input: Partial<Product>): Product {
  const name = (input.name ?? '').trim();
  const sku = (input.sku ?? '').trim();
  const category = input.category ?? 'dining-sets';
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
            id: 'warm-walnut-satin',
            name: 'Warm Walnut Satin',
            materialGroup: 'Solid Wood' as const,
            swatchImage: '/images/quadros/dining-sets/solid-wood-dining-set-8-seater-indoor.jpg',
            swatchHex: '#5C3824',
            productImages: [
              {
                src: '/images/quadros/dining-sets/solid-wood-dining-set-8-seater-indoor.jpg',
                cropMode: 'clean' as const,
                alt: name || 'Custom solid wood piece by QUADROS',
              },
            ],
          },
        ];

  const leadMin = Number(input.leadTime?.min);
  const leadMax = Number(input.leadTime?.max);

  return {
    slug: slugifyProduct(input.slug || name || sku),
    sku,
    name,
    collection: (input.collection ?? '').trim() || catName,
    category,
    story: (input.story ?? '').trim() || 'Made-to-order solid wood and custom joinery piece.',
    materials: Array.isArray(input.materials) ? input.materials : ['warm-walnut-hardwood'],
    finishes,
    dimensions: {
      ...(input.dimensions?.w ? { w: Number(input.dimensions.w) } : {}),
      ...(input.dimensions?.d ? { d: Number(input.dimensions.d) } : {}),
      ...(input.dimensions?.h ? { h: Number(input.dimensions.h) } : {}),
      ...(input.dimensions?.seatH ? { seatH: Number(input.dimensions.seatH) } : {}),
      customizable: input.dimensions?.customizable ?? true,
      ...(input.dimensions?.note?.trim() ? { note: input.dimensions.note.trim() } : { note: 'Made to your measurements' }),
    },
    ...(input.weightKg ? { weightKg: Number(input.weightKg) } : {}),
    ...(Number.isFinite(leadMin) && leadMin > 0 && Number.isFinite(leadMax) && leadMax > 0
      ? {
          leadTime: {
            min: leadMin,
            max: leadMax,
            unit: 'weeks' as const,
          },
        }
      : {}),
    indoorOutdoor: input.indoorOutdoor === 'covered-outdoor' ? 'covered-outdoor' : 'indoor',
    care: (input.care ?? '').trim() || 'Wipe with a dry cotton cloth. Avoid standing moisture.',
    downloads: Array.isArray(input.downloads) ? input.downloads : [],
    relatedSpaces: Array.isArray(input.relatedSpaces) ? input.relatedSpaces : [],
    relatedProducts: Array.isArray(input.relatedProducts) ? input.relatedProducts : [],
    featured: Boolean(input.featured),
    isPreviewAsset: input.isPreviewAsset ?? false,
    ...(priceNum !== undefined ? { price: priceNum, priceCurrency: input.priceCurrency || 'PHP' } : {}),
    priceNote: input.priceNote?.trim() || 'Made to order — message for a free quote',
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
