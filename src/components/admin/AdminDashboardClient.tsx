'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  ExternalLink,
  Star,
  LogOut,
  Check,
  X,
  Eye,
  EyeOff,
  Lock,
  Copy,
} from 'lucide-react';
import type { Product } from '@/types/catalog';
import { CATEGORIES } from '@/data/categories';
import { QuadrosMark } from '@/components/brand/QuadrosMark';
import { PreviewImage } from '@/components/ui/PreviewImage';
import { formatPrice } from '@/lib/format';
import { ProductFormModal } from '@/components/admin/ProductFormModal';
import { EASE_SETTLE } from '@/components/ui/MotionPrimitives';

interface AdminDashboardClientProps {
  initialAuthenticated: boolean;
  adminConfigured: boolean;
  initialProducts: Product[];
}

export function AdminDashboardClient({
  initialAuthenticated,
  adminConfigured,
  initialProducts,
}: AdminDashboardClientProps) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [featuredOnly, setFeaturedOnly] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deletingProduct, setDeletingProduct] = useState<Product | null>(null);

  const [inlinePriceSlug, setInlinePriceSlug] = useState<string | null>(null);
  const [inlinePriceValue, setInlinePriceValue] = useState('');

  const [toast, setToast] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const showToast = (type: 'ok' | 'err', text: string) => {
    setToast({ type, text });
    setTimeout(() => {
      setToast((curr) => (curr?.text === text ? null : curr));
    }, 3200);
  };

  const fetchProducts = async () => {
    const res = await fetch('/api/admin/products', { cache: 'no-store' });
    if (res.ok) {
      const data = (await res.json()) as { products: Product[] };
      setProducts(data.products);
    }
  };

  const openCreateModal = () => {
    setModalMode('create');
    setEditingProduct(null);
    setModalOpen(true);
  };

  const openEditModal = (item: Product) => {
    setModalMode('edit');
    setEditingProduct(item);
    setModalOpen(true);
  };

  const openDuplicateModal = (item: Product) => {
    setModalMode('create');
    setEditingProduct(item);
    setModalOpen(true);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        setAuthError(data.error || 'Incorrect password');
        return;
      }
      setAuthenticated(true);
      setPassword('');
      await fetchProducts();
    } catch {
      setAuthError('Unable to reach server');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/auth', { method: 'DELETE' });
    setAuthenticated(false);
    setProducts([]);
  };

  const handleInlinePriceSave = async (product: Product) => {
    const trimmed = inlinePriceValue.trim();
    const numeric = trimmed === '' ? undefined : Number(trimmed);
    if (trimmed !== '' && (!Number.isFinite(numeric) || (numeric ?? 0) < 0)) {
      showToast('err', 'Enter a valid positive number or leave blank.');
      return;
    }

    const updatedPayload: Product = {
      ...product,
      price: numeric && numeric > 0 ? Math.round(numeric) : undefined,
      priceCurrency: numeric && numeric > 0 ? product.priceCurrency || 'PHP' : undefined,
    };

    try {
      const res = await fetch(`/api/admin/products/${encodeURIComponent(product.slug)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedPayload),
      });
      const data = (await res.json()) as { product?: Product; error?: string };
      if (!res.ok || !data.product) throw new Error(data.error || 'Update failed');

      setProducts((prev) =>
        prev.map((p) => (p.slug === product.slug ? data.product! : p))
      );
      setInlinePriceSlug(null);
      showToast('ok', `Updated price for ${data.product.name}`);
    } catch (err) {
      showToast('err', err instanceof Error ? err.message : 'Failed to update price');
    }
  };

  const handleToggleFeatured = async (product: Product) => {
    const updatedPayload: Product = { ...product, featured: !product.featured };
    try {
      const res = await fetch(`/api/admin/products/${encodeURIComponent(product.slug)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedPayload),
      });
      const data = (await res.json()) as { product?: Product };
      if (!res.ok || !data.product) throw new Error('Update failed');

      setProducts((prev) =>
        prev.map((p) => (p.slug === product.slug ? data.product! : p))
      );
      showToast(
        'ok',
        data.product.featured
          ? `Featured "${data.product.name}" on Home`
          : `Removed "${data.product.name}" from Featured`
      );
    } catch {
      showToast('err', 'Could not update featured status');
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deletingProduct) return;
    try {
      const res = await fetch(
        `/api/admin/products/${encodeURIComponent(deletingProduct.slug)}`,
        { method: 'DELETE' }
      );
      if (!res.ok) throw new Error('Delete failed');
      setProducts((prev) => prev.filter((p) => p.slug !== deletingProduct.slug));
      showToast('ok', `Deleted "${deletingProduct.name}"`);
      setDeletingProduct(null);
    } catch {
      showToast('err', 'Failed to delete product');
    }
  };

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (categoryFilter !== 'all' && p.category !== categoryFilter) return false;
      if (featuredOnly && !p.featured) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.collection.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q)
      );
    });
  }, [products, search, categoryFilter, featuredOnly]);

  const stats = useMemo(() => {
    const priced = products.filter((p) => typeof p.price === 'number' && p.price > 0).length;
    const featured = products.filter((p) => p.featured).length;
    const categories = new Set(products.map((p) => p.category)).size;
    return { total: products.length, priced, featured, categories };
  }, [products]);

  if (!authenticated) {
    return (
      <div
        className="min-h-[100dvh] bg-black-q text-paper flex items-center justify-center px-4 py-10"
        data-theme="dark"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_SETTLE }}
          className="w-full max-w-md border-[3px] border-[var(--q-line-dark)] bg-graphite p-6 sm:p-10 space-y-6"
        >
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-3">
              <QuadrosMark size={26} variant="mono-light" />
              <span className="font-display text-xs tracking-[0.2em] uppercase">
                QUADROS Admin
              </span>
            </div>
            <Lock className="h-4 w-4 text-ash-q" aria-hidden="true" />
          </div>

          <div className="space-y-1.5">
            <h1 className="type-h2 text-paper text-2xl sm:text-3xl">Workshop Catalog</h1>
            <p className="text-sm text-ash-q">
              Sign in to add, edit, or delete pieces, upload build photos, and update pricing.
            </p>
          </div>

          {!adminConfigured && (
            <div className="border border-grain-light/50 bg-black-q p-3.5 text-xs text-ash-q space-y-1">
              <p className="type-mono text-grain-light uppercase">Environment Setup Needed</p>
              <p>
                Set <code className="text-paper">ADMIN_PASSWORD</code> in{' '}
                <code className="text-paper">.env.local</code> before signing in.
              </p>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="admin-password" className="block type-mono text-ash-q uppercase">
                Admin Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter ADMIN_PASSWORD"
                  className="w-full min-h-[48px] border border-[var(--q-line-dark)] bg-black-q px-3.5 pr-12 text-base sm:text-sm text-paper placeholder:text-ash-q/50 focus:border-grain-light focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center text-ash-q hover:text-paper cursor-pointer"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {authError && <p className="type-mono text-grain-light">{authError}</p>}

            <button
              type="submit"
              disabled={authLoading}
              className="btn-primary-light w-full min-h-[48px] type-label cursor-pointer disabled:opacity-60"
            >
              {authLoading ? 'Signing in...' : 'Enter Dashboard'}
            </button>
          </form>

          <div className="pt-1">
            <Link
              href="/"
              className="link-editorial type-mono inline-flex min-h-[44px] items-center gap-1.5 text-ash-q hover:text-paper pb-0.5"
            >
              <span>Back to storefront</span>
              <span className="link-arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-mist text-ink pb-28 md:pb-20">
      {/* Top Studio Bar */}
      <header className="sticky top-0 z-30 bg-paper/95 backdrop-blur-md border-b border-[var(--q-line)]">
        <div className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12 h-14 sm:h-20 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <QuadrosMark size={24} />
            <div className="min-w-0">
              <span className="font-display text-[11px] sm:text-xs tracking-[0.2em] uppercase block truncate">
                QUADROS Admin
              </span>
              <span className="type-mono text-ink-muted text-[11px]">
                Woodworks &amp; Custom Furniture
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Link
              href="/"
              target="_blank"
              className="btn-outline hidden sm:inline-flex min-h-[42px] items-center gap-1.5 border border-[var(--q-line)] px-4 type-label text-ink"
            >
              <span>View Site</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={openCreateModal}
              className="btn-primary hidden md:inline-flex min-h-[42px] items-center gap-1.5 px-5 type-label cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              <span>Add Piece</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              aria-label="Sign out"
              className="btn-icon inline-flex min-h-[42px] min-w-[42px] items-center justify-center border border-[var(--q-line)] text-ink cursor-pointer"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12 pt-5 sm:pt-8 space-y-5 sm:space-y-8">
        {/* KPI Summary Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
          <div className="border-[2px] border-black-q/15 bg-paper p-3.5 sm:p-5">
            <p className="type-mono text-ink-muted uppercase text-[11px] sm:text-xs">Total Pieces</p>
            <p className="font-sans font-medium text-2xl sm:text-3xl text-ink mt-0.5 sm:mt-1">
              {stats.total}
            </p>
          </div>
          <div className="border-[2px] border-black-q/15 bg-paper p-3.5 sm:p-5">
            <p className="type-mono text-ink-muted uppercase text-[11px] sm:text-xs">Priced</p>
            <p className="font-sans font-medium text-2xl sm:text-3xl text-ink mt-0.5 sm:mt-1">
              {stats.priced}
            </p>
          </div>
          <div className="border-[2px] border-black-q/15 bg-paper p-3.5 sm:p-5">
            <p className="type-mono text-ink-muted uppercase text-[11px] sm:text-xs">Featured</p>
            <p className="font-sans font-medium text-2xl sm:text-3xl text-ink mt-0.5 sm:mt-1">
              {stats.featured}
            </p>
          </div>
          <div className="border-[2px] border-black-q/15 bg-paper p-3.5 sm:p-5">
            <p className="type-mono text-ink-muted uppercase text-[11px] sm:text-xs">Categories</p>
            <p className="font-sans font-medium text-2xl sm:text-3xl text-ink mt-0.5 sm:mt-1">
              {stats.categories}
            </p>
          </div>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="space-y-3 pb-4 border-b border-[var(--q-line)]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="h-4 w-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search name, SKU, or collection..."
                className="w-full min-h-[48px] sm:min-h-[44px] border border-[var(--q-line)] bg-paper pl-10 pr-3 text-base sm:text-sm text-ink focus:border-grain focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2.5">
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="hidden md:block min-h-[44px] border border-[var(--q-line)] bg-paper px-3 text-sm text-ink focus:border-grain focus:outline-none cursor-pointer"
              >
                <option value="all">All Categories ({products.length})</option>
                {CATEGORIES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => setFeaturedOnly((v) => !v)}
                className={`min-h-[44px] px-4 type-label border transition-colors cursor-pointer ${
                  featuredOnly
                    ? 'bg-black-q text-paper border-black-q'
                    : 'border-[var(--q-line)] bg-paper text-ink-muted hover:text-ink'
                }`}
              >
                Featured Only
              </button>
            </div>
          </div>

          {/* Mobile Horizontal Category Pills */}
          <div className="flex md:hidden items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
            <button
              type="button"
              onClick={() => setCategoryFilter('all')}
              className={`min-h-[38px] px-3.5 type-mono shrink-0 border transition-colors ${
                categoryFilter === 'all'
                  ? 'bg-black-q text-paper border-black-q'
                  : 'border-[var(--q-line)] bg-paper text-ink-muted'
              }`}
            >
              All ({products.length})
            </button>
            {CATEGORIES.map((c) => {
              const count = products.filter((p) => p.category === c.slug).length;
              if (count === 0) return null;
              const active = categoryFilter === c.slug;
              return (
                <button
                  key={c.slug}
                  type="button"
                  onClick={() => setCategoryFilter(c.slug)}
                  className={`min-h-[38px] px-3.5 type-mono shrink-0 border transition-colors ${
                    active
                      ? 'bg-black-q text-paper border-black-q'
                      : 'border-[var(--q-line)] bg-paper text-ink-muted'
                  }`}
                >
                  {c.name} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Product List */}
        {filteredProducts.length === 0 ? (
          <div className="border border-[var(--q-line)] bg-paper py-16 text-center space-y-3">
            <p className="type-card text-ink">No matching pieces found.</p>
            <p className="text-sm text-ink-muted">Try clearing your search or tap Add Piece.</p>
          </div>
        ) : (
          <>
            {/* Mobile Card Layout (< lg) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 lg:hidden">
              {filteredProducts.map((item) => {
                const primaryImg = item.finishes[0]?.productImages[0];
                const totalPhotos = item.finishes.reduce(
                  (acc, f) => acc + f.productImages.length,
                  0
                );
                const catLabel =
                  CATEGORIES.find((c) => c.slug === item.category)?.name ?? item.category;
                const isEditingPrice = inlinePriceSlug === item.slug;

                return (
                  <article
                    key={item.slug}
                    className="border-[2px] border-black-q/20 bg-paper p-4 space-y-3.5"
                  >
                    <div className="flex items-start gap-3.5">
                      <Link
                        href={`/products/${item.slug}`}
                        target="_blank"
                        className="relative h-20 w-20 shrink-0 overflow-hidden bg-mist-deep border border-[var(--q-line)]"
                      >
                        <PreviewImage
                          src={primaryImg?.src}
                          alt={item.name}
                          cropMode={primaryImg?.cropMode}
                          objectPosition={primaryImg?.objectPosition}
                          sizes="80px"
                        />
                        <span className="absolute bottom-1 right-1 bg-black-q/85 text-paper px-1.5 py-0.5 type-mono text-[10px]">
                          {totalPhotos}
                        </span>
                      </Link>

                      <div className="flex-1 min-w-0 space-y-1">
                        <Link
                          href={`/products/${item.slug}`}
                          target="_blank"
                          className="text-base font-medium text-ink leading-snug line-clamp-2 hover:text-grain"
                        >
                          {item.name}
                        </Link>
                        <p className="type-mono text-ink-muted truncate">{catLabel}</p>
                        <p className="type-mono text-ink-muted/80 text-[11px] truncate">
                          {item.sku}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => void handleToggleFeatured(item)}
                        aria-label={item.featured ? 'Unfeature piece' : 'Feature piece'}
                        className={`inline-flex h-11 w-11 shrink-0 items-center justify-center border transition-colors cursor-pointer ${
                          item.featured
                            ? 'border-grain bg-grain/10 text-grain'
                            : 'border-[var(--q-line)] text-ink-muted'
                        }`}
                      >
                        <Star className={`h-4 w-4 ${item.featured ? 'fill-current' : ''}`} />
                      </button>
                    </div>

                    {isEditingPrice ? (
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          inputMode="numeric"
                          min={0}
                          step={100}
                          autoFocus
                          value={inlinePriceValue}
                          onChange={(e) => setInlinePriceValue(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') void handleInlinePriceSave(item);
                            if (e.key === 'Escape') setInlinePriceSlug(null);
                          }}
                          placeholder="Price in PHP (blank = quote)"
                          className="flex-1 min-w-0 min-h-[46px] border border-grain bg-mist px-3 text-base text-ink focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => void handleInlinePriceSave(item)}
                          aria-label="Save price"
                          className="btn-primary inline-flex h-[46px] w-[46px] shrink-0 items-center justify-center cursor-pointer"
                        >
                          <Check className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setInlinePriceSlug(null)}
                          aria-label="Cancel price edit"
                          className="btn-icon inline-flex h-[46px] w-[46px] shrink-0 items-center justify-center border border-[var(--q-line)] text-ink-muted cursor-pointer"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setInlinePriceSlug(item.slug);
                          setInlinePriceValue(item.price ? String(item.price) : '');
                        }}
                        className="w-full min-h-[46px] flex items-center justify-between px-3.5 bg-mist border border-[var(--q-line)] text-left active:scale-[0.99] transition-transform cursor-pointer"
                      >
                        <span className="type-mono text-ink font-medium truncate pr-2">
                          {formatPrice(item.price, item.priceCurrency, item.priceNote)}
                        </span>
                        <span className="inline-flex items-center gap-1.5 type-mono text-ink-muted text-[11px] shrink-0">
                          <Pencil className="h-3 w-3" />
                          <span>Edit</span>
                        </span>
                      </button>
                    )}

                    <div className="grid grid-cols-4 gap-2 pt-0.5">
                      <button
                        type="button"
                        onClick={() => openEditModal(item)}
                        className="col-span-2 btn-outline inline-flex min-h-[44px] items-center justify-center gap-1.5 border border-black-q type-label text-ink cursor-pointer"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => openDuplicateModal(item)}
                        aria-label={`Duplicate ${item.name}`}
                        className="btn-icon inline-flex min-h-[44px] items-center justify-center gap-1 border border-[var(--q-line)] text-ink type-mono text-[11px] cursor-pointer"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeletingProduct(item)}
                        aria-label={`Delete ${item.name}`}
                        className="btn-icon inline-flex min-h-[44px] items-center justify-center border border-[var(--q-line)] text-ink-muted hover:text-ink cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Desktop Table Layout (lg+) */}
            <div className="hidden lg:block border-[2px] border-black-q/20 divide-y divide-[var(--q-line)] bg-paper">
              <div className="grid grid-cols-12 gap-4 px-5 py-3 bg-mist type-mono text-ink-muted uppercase">
                <div className="col-span-5">Piece &amp; Photos</div>
                <div className="col-span-2">Category</div>
                <div className="col-span-2">Price</div>
                <div className="col-span-1 text-center">Featured</div>
                <div className="col-span-2 text-right">Actions</div>
              </div>

              {filteredProducts.map((item) => {
                const primaryImg = item.finishes[0]?.productImages[0];
                const totalPhotos = item.finishes.reduce(
                  (acc, f) => acc + f.productImages.length,
                  0
                );
                const catLabel =
                  CATEGORIES.find((c) => c.slug === item.category)?.name ?? item.category;
                const isEditingPrice = inlinePriceSlug === item.slug;

                return (
                  <div
                    key={item.slug}
                    className="grid grid-cols-12 gap-4 px-5 py-4 items-center hover:bg-mist/50 transition-colors"
                  >
                    <div className="col-span-5 flex items-center gap-4 min-w-0">
                      <div className="relative h-16 w-14 shrink-0 overflow-hidden bg-mist-deep border border-[var(--q-line)]">
                        <PreviewImage
                          src={primaryImg?.src}
                          alt={item.name}
                          cropMode={primaryImg?.cropMode}
                          objectPosition={primaryImg?.objectPosition}
                          sizes="64px"
                        />
                      </div>
                      <div className="min-w-0 space-y-0.5">
                        <p className="text-sm font-medium text-ink truncate">{item.name}</p>
                        <p className="type-mono text-ink-muted truncate">
                          {item.sku} · {totalPhotos} {totalPhotos === 1 ? 'photo' : 'photos'} ·{' '}
                          {item.finishes.length} {item.finishes.length === 1 ? 'finish' : 'finishes'}
                        </p>
                      </div>
                    </div>

                    <div className="col-span-2">
                      <span className="text-sm text-ink">{catLabel}</span>
                    </div>

                    <div className="col-span-2">
                      {isEditingPrice ? (
                        <div className="flex items-center gap-1.5">
                          <input
                            type="number"
                            inputMode="numeric"
                            min={0}
                            step={100}
                            autoFocus
                            value={inlinePriceValue}
                            onChange={(e) => setInlinePriceValue(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') void handleInlinePriceSave(item);
                              if (e.key === 'Escape') setInlinePriceSlug(null);
                            }}
                            placeholder="0 = quote"
                            className="w-28 min-h-[36px] border border-grain bg-mist px-2 text-sm text-ink focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() => void handleInlinePriceSave(item)}
                            aria-label="Save price"
                            className="btn-icon inline-flex h-9 w-9 items-center justify-center border border-[var(--q-line)] text-ink cursor-pointer"
                          >
                            <Check className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setInlinePriceSlug(null)}
                            aria-label="Cancel price edit"
                            className="btn-icon inline-flex h-9 w-9 items-center justify-center border border-[var(--q-line)] text-ink-muted cursor-pointer"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setInlinePriceSlug(item.slug);
                            setInlinePriceValue(item.price ? String(item.price) : '');
                          }}
                          className="group inline-flex items-center gap-2 text-left type-mono text-xs text-ink hover:text-grain cursor-pointer"
                          title="Click to edit price"
                        >
                          <span className="line-clamp-2">
                            {formatPrice(item.price, item.priceCurrency, item.priceNote)}
                          </span>
                          <Pencil className="h-3 w-3 shrink-0 opacity-40 group-hover:opacity-100 transition-opacity" />
                        </button>
                      )}
                    </div>

                    <div className="col-span-1 flex justify-center">
                      <button
                        type="button"
                        onClick={() => void handleToggleFeatured(item)}
                        aria-label={item.featured ? 'Unfeature piece' : 'Feature piece'}
                        className={`inline-flex h-9 w-9 items-center justify-center border transition-colors cursor-pointer ${
                          item.featured
                            ? 'border-grain bg-grain/10 text-grain'
                            : 'border-[var(--q-line)] text-ink-muted hover:text-ink'
                        }`}
                      >
                        <Star className={`h-4 w-4 ${item.featured ? 'fill-current' : ''}`} />
                      </button>
                    </div>

                    <div className="col-span-2 flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEditModal(item)}
                        className="btn-outline inline-flex min-h-[38px] items-center gap-1.5 border border-[var(--q-line)] px-3 type-label text-ink cursor-pointer"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        <span>Edit</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => openDuplicateModal(item)}
                        aria-label={`Duplicate ${item.name}`}
                        title="Duplicate design"
                        className="btn-icon inline-flex min-h-[38px] min-w-[38px] items-center justify-center border border-[var(--q-line)] text-ink cursor-pointer"
                      >
                        <Copy className="h-3.5 w-3.5" />
                      </button>

                      <Link
                        href={`/products/${item.slug}`}
                        target="_blank"
                        aria-label={`View ${item.name}`}
                        className="btn-icon inline-flex min-h-[38px] min-w-[38px] items-center justify-center border border-[var(--q-line)] text-ink"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </Link>

                      <button
                        type="button"
                        onClick={() => setDeletingProduct(item)}
                        aria-label={`Delete ${item.name}`}
                        className="btn-icon inline-flex min-h-[38px] min-w-[38px] items-center justify-center border border-[var(--q-line)] text-ink-muted hover:text-ink cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* Sharp Monochrome Mobile Floating Bar */}
      <div
        className="fixed left-1/2 z-40 -translate-x-1/2 md:hidden"
        style={{ bottom: 'calc(16px + env(safe-area-inset-bottom))' }}
      >
        <div className="flex items-center gap-1 bg-black-q px-2 py-1.5 text-paper shadow-[0_-8px_32px_rgba(13,13,13,0.3)] border border-[var(--q-line-dark)]">
          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex min-h-[44px] items-center gap-2 bg-grain px-5 type-label text-paper active:scale-95 transition-transform cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Add Piece</span>
          </button>
          <span className="h-4 w-px bg-[var(--q-line-dark)]" aria-hidden="true" />
          <Link
            href="/"
            target="_blank"
            className="inline-flex min-h-[44px] items-center gap-1.5 px-4 type-label text-ash-q hover:text-paper active:scale-95 transition-all"
          >
            <span>Site</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Add / Edit / Duplicate Modal */}
      <ProductFormModal
        open={modalOpen}
        mode={modalMode}
        product={editingProduct}
        onClose={() => setModalOpen(false)}
        onSaved={(saved, mode) => {
          setModalOpen(false);
          if (mode === 'create') {
            setProducts((prev) => [saved, ...prev]);
            showToast('ok', `Added "${saved.name}" to catalog`);
          } else {
            setProducts((prev) =>
              prev.map((p) => (p.slug === editingProduct?.slug ? saved : p))
            );
            showToast('ok', `Saved changes to "${saved.name}"`);
          }
        }}
        onError={(msg) => showToast('err', msg)}
      />

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deletingProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDeletingProduct(null)}
              className="absolute inset-0 bg-black-q/65"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2, ease: EASE_SETTLE }}
              className="relative z-10 w-full max-w-md bg-paper border-[3px] border-black-q p-6 space-y-5 shadow-2xl"
            >
              <div className="space-y-2">
                <p className="type-mono text-grain uppercase">Confirm Deletion</p>
                <h2 className="type-card text-ink">
                  Delete &ldquo;{deletingProduct.name}&rdquo;?
                </h2>
                <p className="text-sm text-ink-muted">
                  This removes the piece ({deletingProduct.sku}) from the live catalog immediately.
                </p>
              </div>
              <div className="grid grid-cols-2 sm:flex sm:justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setDeletingProduct(null)}
                  className="btn-outline min-h-[46px] px-5 border border-black-q text-ink type-label cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => void handleDeleteConfirm()}
                  className="btn-primary min-h-[46px] px-5 type-label cursor-pointer"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.25, ease: EASE_SETTLE }}
            className={`fixed bottom-24 md:bottom-5 left-4 right-4 md:left-auto md:right-5 z-50 px-5 py-3.5 shadow-xl border type-label text-center md:text-left ${
              toast.type === 'ok'
                ? 'bg-black-q text-paper border-[var(--q-line-dark)]'
                : 'bg-grain text-paper border-grain'
            }`}
          >
            {toast.text}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
