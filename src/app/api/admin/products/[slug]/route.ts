import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { isAdminAuthenticated } from '@/lib/adminAuth';
import {
  deleteProduct,
  getProductBySlugFromStore,
  updateProduct,
} from '@/lib/productStore';
import type { Product } from '@/types/catalog';

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { slug } = await context.params;
  const product = await getProductBySlugFromStore(slug);
  if (!product) {
    return NextResponse.json({ error: 'Product not found' }, { status: 404 });
  }
  return NextResponse.json({ product });
}

export async function PUT(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { slug } = await context.params;
    const body = (await request.json()) as Product;
    if (!body?.name?.trim() || !body?.sku?.trim() || !body?.category) {
      return NextResponse.json(
        { error: 'Name, SKU, and Category are required.' },
        { status: 400 }
      );
    }

    const cleanPrice =
      typeof body.price === 'number' && Number.isFinite(body.price) && body.price > 0
        ? Math.round(body.price)
        : undefined;

    const payload: Product = {
      ...body,
      name: body.name.trim(),
      sku: body.sku.trim(),
      price: cleanPrice,
      priceCurrency: cleanPrice ? body.priceCurrency || 'PHP' : undefined,
      priceNote: body.priceNote?.trim() || undefined,
    };

    const updated = await updateProduct(slug, payload);
    if (!updated) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }
    revalidatePath('/', 'layout');
    return NextResponse.json({ product: updated });
  } catch {
    return NextResponse.json({ error: 'Failed to update product' }, { status: 400 });
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { slug } = await context.params;
  const deleted = await deleteProduct(slug);
  if (!deleted) {
    return NextResponse.json({ error: 'Product not found' }, { status: 404 });
  }
  revalidatePath('/', 'layout');
  return NextResponse.json({ deleted: true });
}

