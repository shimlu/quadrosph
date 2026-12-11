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
import { StudioMark } from '@/components/brand/StudioMark';
import { PreviewImage } from '@/components/ui/PreviewImage';
import { formatPrice } from '@/lib/format';
import { ProductFormModal } from '@/components/admin/ProductFormModal';
import { EASE_SETTLE } from '@/components/ui/MotionPrimitives';

interface AdminDashboardClientProps {
  initialAuthenticated: boolean;
  usingDefaultPassword: boolean;
  initialProducts: Product[];
}

export function AdminDashboardClient({
  initialAuthenticated,
  usingDefaultPassword,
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
      <div className="min-h-[100dvh] bg-basalt text-chalk flex items-center justify-center px-4 py-10" data-theme="dark">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_SETTLE }}
          className="w-full max-w-md border border-[var(--line-hairline-dark)] bg-basalt-elev p-6 sm:p-10 space-y-6"
        >
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-3">
              <StudioMark size={26} />
              <span className="font-sans text-xs font-medium tracking-[0.14em] uppercase">
                Meridian Admin
              </span>
            </div>
            <Lock className="h-4 w-4 text-chalk-muted" aria-hidden="true" />
          </div>

          <div className="space-y-1.5">
            <h1 className="type-h2 text-chalk text-2xl sm:text-3xl">Catalog Studio</h1>
            <p className="text-sm text-chalk-muted">
              Sign in to add, edit, or delete products, upload photos, and update pricing.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="admin-password" className="block type-mono text-chalk-muted uppercase">
                Admin Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter studio password"
                  className="w-full min-h-[48px] border border-[var(--line-hairline-dark)] bg-basalt px-3.5 pr-12 text-base sm:text-sm text-chalk placeholder:text-chalk-muted/50 focus:border-narra-dark focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center text-chalk-muted hover:text-chalk cursor-pointer"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {authError && (
              <p className="type-mono text-narra-dark">{authError}</p>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="w-full min-h-[48px] bg-chalk text-timber type-label hover:bg-limestone-soft active:scale-[0.985] transition-all cursor-pointer disabled:opacity-60"
            >
              {authLoading ? 'Signing in...' : 'Enter Dashboard'}
            </button>
          </form>

          {usingDefaultPassword && (
            <div className="border-t border-[var(--line-hairline-dark)] pt-4 space-y-1">
              <p className="type-mono text-chalk-muted">
                Default password: <span className="text-chalk">meridian-admin</span>
              </p>
              <p className="text-xs text-chalk-muted/80">
                Set <code className="text-chalk">ADMIN_PASSWORD</code> in <code className="text-chalk">.env.local</code> to change it.
              </p>
            </div>
          )}

          <div className="pt-1">
            <Link
              href="/"
              className="link-editorial type-mono inline-flex min-h-[44px] items-center gap-1.5 text-chalk-muted hover:text-chalk pb-0.5"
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
    <div className="min-h-screen bg-limestone text-timber pb-28 md:pb-20">
      {/* Top Studio Bar */}
      <header className="sticky top-0 z-30 bg-limestone/95 backdrop-blur-md border-b border-[var(--line-hairline)]">
        <div className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12 h-14 sm:h-20 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <StudioMark size={22} />
            <div className="min-w-0">
              <span className="font-sans text-[11px] sm:text-xs font-medium tracking-[0.14em] uppercase block truncate">
                Meridian Woodworks
              </span>
              <span className="type-mono text-ash text-[11px]">Catalog Admin</span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Link
              href="/"
              target="_blank"
              className="btn-outline hidden sm:inline-flex min-h-[42px] items-center gap-1.5 border border-[var(--line-hairline)] px-4 type-label text-timber"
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
              <span>Add Product</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              aria-label="Sign out"
              className="btn-icon inline-flex min-h-[42px] min-w-[42px] items-center justify-center border border-[var(--line-hairline)] text-timber cursor-pointer"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1560px] px-4 sm:px-8 lg:px-12 pt-5 sm:pt-8 space-y-5 sm:space-y-8">
        {/* KPI Summary Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
          <div className="border border-[var(--line-hairline)] bg-limestone-soft/45 p-3.5 sm:p-5">
            <p className="type-mono text-ash uppercase text-[11px] sm:text-xs">Total Pieces</p>
            <p className="font-serif text-2xl sm:text-3xl text-timber mt-0.5 sm:mt-1">{stats.total}</p>
          </div>
          <div className="border border-[var(--line-hairline)] bg-limestone-soft/45 p-3.5 sm:p-5">
            <p className="type-mono text-ash uppercase text-[11px] sm:text-xs">Priced</p>
            <p className="font-serif text-2xl sm:text-3xl text-timber mt-0.5 sm:mt-1">{stats.priced}</p>
          </div>
          <div className="border border-[var(--line-hairline)] bg-limestone-soft/45 p-3.5 sm:p-5">
            <p className="type-mono text-ash uppercase text-[11px] sm:text-xs">Featured</p>
            <p className="font-serif text-2xl sm:text-3xl text-timber mt-0.5 sm:mt-1">{stats.featured}</p>
          </div>
          <div className="border border-[var(--line-hairline)] bg-limestone-soft/45 p-3.5 sm:p-5">
            <p className="type-mono text-ash uppercase text-[11px] sm:text-xs">Categories</p>
            <p className="font-serif text-2xl sm:text-3xl text-timber mt-0.5 sm:mt-1">{stats.categories}</p>
          </div>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="space-y-3 pb-4 border-b border-[var(--line-hairline)]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="h-4 w-4 text-ash absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search name, SKU, or collection..."
                className="w-full min-h-[48px] sm:min-h-[44px] border border-[var(--line-hairline)] bg-limestone pl-10 pr-3 text-base sm:text-sm text-timber focus:border-narra focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2.5">
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="hidden md:block min-h-[44px] border border-[var(--line-hairline)] bg-limestone px-3 text-sm text-timber focus:border-narra focus:outline-none cursor-pointer"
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
                    ? 'bg-basalt text-chalk border-basalt'
                    : 'border-[var(--line-hairline)] text-ash hover:text-timber'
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
                  ? 'bg-basalt text-chalk border-basalt'
                  : 'border-[var(--line-hairline)] text-ash'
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
                      ? 'bg-basalt text-chalk border-basalt'
                      : 'border-[var(--line-hairline)] text-ash'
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
          <div className="border border-[var(--line-hairline)] py-16 text-center space-y-3">
            <p className="type-card text-timber">No matching products found.</p>
            <p className="text-sm text-ash">Try clearing your search or tap Add Product.</p>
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
                    className="border border-[var(--line-hairline)] bg-limestone p-4 space-y-3.5"
                  >
                    {/* Top Row: Thumbnail + Name + Star */}
                    <div className="flex items-start gap-3.5">
                      <Link
                        href={`/products/${item.slug}`}
                        target="_blank"
                        className="relative h-20 w-20 shrink-0 overflow-hidden bg-limestone-soft border border-[var(--line-hairline)]"
                      >
                        <PreviewImage
                          src={primaryImg?.src}
                          alt={item.name}
                          cropMode={primaryImg?.cropMode}
                          sizes="80px"
                        />
                        <span className="absolute bottom-1 right-1 bg-basalt/80 text-chalk px-1.5 py-0.5 type-mono text-[10px]">
                          {totalPhotos}
                        </span>
                      </Link>

                      <div className="flex-1 min-w-0 space-y-1">
                        <Link
                          href={`/products/${item.slug}`}
                          target="_blank"
                          className="text-base font-medium text-timber leading-snug line-clamp-2 hover:text-narra"
                        >
                          {item.name}
                        </Link>
                        <p className="type-mono text-ash truncate">{catLabel}</p>
                        <p className="type-mono text-ash/80 text-[11px] truncate">{item.sku}</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => void handleToggleFeatured(item)}
                        aria-label={item.featured ? 'Unfeature product' : 'Feature product'}
                        className={`inline-flex h-11 w-11 shrink-0 items-center justify-center border transition-colors cursor-pointer ${
                          item.featured
                            ? 'border-narra bg-narra/10 text-narra'
                            : 'border-[var(--line-hairline)] text-ash'
                        }`}
                      >
                        <Star className={`h-4 w-4 ${item.featured ? 'fill-current' : ''}`} />
                      </button>
                    </div>

                    {/* Middle Row: Full-Width Tap-to-Edit Price */}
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
                          placeholder="Price in PHP (blank = on request)"
                          className="flex-1 min-w-0 min-h-[46px] border border-narra bg-limestone px-3 text-base text-timber focus:outline-none"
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
                          className="btn-icon inline-flex h-[46px] w-[46px] shrink-0 items-center justify-center border border-[var(--line-hairline)] text-ash cursor-pointer"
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
                        className="w-full min-h-[46px] flex items-center justify-between px-3.5 bg-limestone-soft/65 border border-[var(--line-hairline)] text-left active:scale-[0.99] transition-transform cursor-pointer"
                      >
                        <span className="type-mono text-timber font-medium">
                          {formatPrice(item.price, item.priceCurrency)}
                        </span>
                        <span className="inline-flex items-center gap-1.5 type-mono text-ash text-[11px]">
                          <Pencil className="h-3 w-3" />
                          <span>Tap to edit price</span>
                        </span>
                      </button>
                    )}

                    {/* Bottom Action Bar */}
                    <div className="grid grid-cols-4 gap-2 pt-0.5">
                      <button
                        type="button"
                        onClick={() => openEditModal(item)}
                        className="col-span-2 btn-outline inline-flex min-h-[44px] items-center justify-center gap-1.5 border border-timber type-label text-timber cursor-pointer"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => openDuplicateModal(item)}
                        aria-label={`Duplicate ${item.name}`}
                        className="btn-icon inline-flex min-h-[44px] items-center justify-center gap-1 border border-[var(--line-hairline)] text-timber type-mono text-[11px] cursor-pointer"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeletingProduct(item)}
                        aria-label={`Delete ${item.name}`}
                        className="btn-icon inline-flex min-h-[44px] items-center justify-center border border-[var(--line-hairline)] text-ash hover:text-timber cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Desktop Table Layout (lg+) */}
            <div className="hidden lg:block border border-[var(--line-hairline)] divide-y divide-[var(--line-hairline)] bg-limestone">
              <div className="grid grid-cols-12 gap-4 px-5 py-3 bg-limestone-soft/60 type-mono text-ash uppercase">
                <div className="col-span-5">Product &amp; Photos</div>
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
                    className="grid grid-cols-12 gap-4 px-5 py-4 items-center hover:bg-limestone-soft/30 transition-colors"
                  >
                    <div className="col-span-5 flex items-center gap-4 min-w-0">
                      <div className="relative h-16 w-14 shrink-0 overflow-hidden bg-limestone-soft border border-[var(--line-hairline)]">
                        <PreviewImage
                          src={primaryImg?.src}
                          alt={item.name}
                          cropMode={primaryImg?.cropMode}
                          sizes="64px"
                        />
                      </div>
                      <div className="min-w-0 space-y-0.5">
                        <p className="text-sm font-medium text-timber truncate">{item.name}</p>
                        <p className="type-mono text-ash truncate">
                          {item.sku} · {totalPhotos} {totalPhotos === 1 ? 'photo' : 'photos'} ·{' '}
                          {item.finishes.length} {item.finishes.length === 1 ? 'finish' : 'finishes'}
                        </p>
                      </div>
                    </div>

                    <div className="col-span-2">
                      <span className="text-sm text-timber">{catLabel}</span>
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
                            placeholder="0 = on request"
                            className="w-28 min-h-[36px] border border-narra bg-limestone px-2 text-sm text-timber focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() => void handleInlinePriceSave(item)}
                            aria-label="Save price"
                            className="btn-icon inline-flex h-9 w-9 items-center justify-center border border-[var(--line-hairline)] text-timber cursor-pointer"
                          >
                            <Check className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setInlinePriceSlug(null)}
                            aria-label="Cancel price edit"
                            className="btn-icon inline-flex h-9 w-9 items-center justify-center border border-[var(--line-hairline)] text-ash cursor-pointer"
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
                          className="group inline-flex items-center gap-2 text-left type-mono text-timber hover:text-narra cursor-pointer"
                          title="Click to edit price"
                        >
                          <span>{formatPrice(item.price, item.priceCurrency)}</span>
                          <Pencil className="h-3 w-3 opacity-40 group-hover:opacity-100 transition-opacity" />
                        </button>
                      )}
                    </div>

                    <div className="col-span-1 flex justify-center">
                      <button
                        type="button"
                        onClick={() => void handleToggleFeatured(item)}
                        aria-label={item.featured ? 'Unfeature product' : 'Feature product'}
                        className={`inline-flex h-9 w-9 items-center justify-center border transition-colors cursor-pointer ${
                          item.featured
                            ? 'border-narra bg-narra/10 text-narra'
                            : 'border-[var(--line-hairline)] text-ash hover:text-timber'
                        }`}
                      >
                        <Star className={`h-4 w-4 ${item.featured ? 'fill-current' : ''}`} />
                      </button>
                    </div>

                    <div className="col-span-2 flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEditModal(item)}
                        className="btn-outline inline-flex min-h-[38px] items-center gap-1.5 border border-[var(--line-hairline)] px-3 type-label text-timber cursor-pointer"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        <span>Edit</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => openDuplicateModal(item)}
                        aria-label={`Duplicate ${item.name}`}
                        title="Duplicate design"
                        className="btn-icon inline-flex min-h-[38px] min-w-[38px] items-center justify-center border border-[var(--line-hairline)] text-timber cursor-pointer"
                      >
                        <Copy className="h-3.5 w-3.5" />
                      </button>

                      <Link
                        href={`/products/${item.slug}`}
                        target="_blank"
                        aria-label={`View ${item.name}`}
                        className="btn-icon inline-flex min-h-[38px] min-w-[38px] items-center justify-center border border-[var(--line-hairline)] text-timber"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </Link>

                      <button
                        type="button"
                        onClick={() => setDeletingProduct(item)}
                        aria-label={`Delete ${item.name}`}
                        className="btn-icon inline-flex min-h-[38px] min-w-[38px] items-center justify-center border border-[var(--line-hairline)] text-ash hover:text-timber cursor-pointer"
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

      {/* Mobile Floating Thumb-Zone Bar */}
      <div
        className="fixed left-1/2 z-40 -translate-x-1/2 md:hidden"
        style={{ bottom: 'calc(16px + env(safe-area-inset-bottom))' }}
      >
        <div className="flex items-center gap-1 rounded-full bg-basalt px-2 py-1.5 text-chalk shadow-[0_-8px_32px_rgba(22,21,19,0.28)] border border-[rgba(244,242,237,0.16)]">
          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-narra px-5 type-label text-chalk active:scale-95 transition-transform cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Add Product</span>
          </button>
          <span className="h-4 w-px bg-[rgba(244,242,237,0.2)]" aria-hidden="true" />
          <Link
            href="/"
            target="_blank"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-4 type-label text-chalk-muted hover:text-chalk active:scale-95 transition-all"
          >
            <span>Site</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Add / Edit / Duplicate Product Modal */}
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
              className="absolute inset-0 bg-basalt/60"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2, ease: EASE_SETTLE }}
              className="relative z-10 w-full max-w-md bg-limestone border border-[var(--line-hairline)] p-6 space-y-5 shadow-2xl"
            >
              <div className="space-y-2">
                <p className="type-mono text-narra uppercase">Confirm Deletion</p>
                <h2 className="type-card text-timber">Delete &ldquo;{deletingProduct.name}&rdquo;?</h2>
                <p className="text-sm text-ash">
                  This removes the piece ({deletingProduct.sku}) from the live catalog immediately.
                </p>
              </div>
              <div className="grid grid-cols-2 sm:flex sm:justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setDeletingProduct(null)}
                  className="btn-outline min-h-[46px] px-5 border border-timber text-timber type-label cursor-pointer"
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

      {/* Mobile-Safe Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.25, ease: EASE_SETTLE }}
            className={`fixed bottom-24 md:bottom-5 left-4 right-4 md:left-auto md:right-5 z-50 px-5 py-3.5 shadow-xl border type-label text-center md:text-left ${
              toast.type === 'ok'
                ? 'bg-basalt text-chalk border-[var(--line-hairline-dark)]'
                : 'bg-narra text-chalk border-narra'
            }`}
          >
            {toast.text}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
