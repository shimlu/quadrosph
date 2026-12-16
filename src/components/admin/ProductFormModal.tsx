'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  Plus,
  Trash2,
  Camera,
  Image as ImageIcon,
  ArrowLeft,
  ArrowRight,
  Loader2,
  Link as LinkIcon,
} from 'lucide-react';
import type { CategorySlug, Product, ProductFinish } from '@/types/catalog';
import type { CropMode } from '@/components/ui/PreviewImage';
import { CATEGORIES } from '@/data/categories';
import { MATERIALS } from '@/data/materials';
import { PreviewImage } from '@/components/ui/PreviewImage';
import { EASE_SETTLE } from '@/components/ui/MotionPrimitives';
import { compressImageForUpload } from '@/lib/imageCompress';

interface ProductFormModalProps {
  open: boolean;
  mode: 'create' | 'edit';
  product: Product | null;
  onClose: () => void;
  onSaved: (saved: Product, mode: 'create' | 'edit') => void;
  onError: (msg: string) => void;
}

const SECTION_TABS = [
  { id: 'section-basics', label: 'Basics' },
  { id: 'section-pricing', label: 'Pricing' },
  { id: 'section-photos', label: 'Photos' },
  { id: 'section-specs', label: 'Specs' },
] as const;

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function createEmptyProduct(): Product {
  return {
    slug: '',
    sku: '',
    name: '',
    collection: 'Dining Sets',
    category: 'dining-sets',
    story: '',
    materials: ['warm-walnut-hardwood'],
    finishes: [
      {
        id: 'warm-walnut-satin',
        name: 'Warm Walnut Satin',
        materialGroup: 'Solid Wood',
        swatchImage: '/images/quadros/dining-sets/solid-wood-dining-set-8-seater-indoor.jpg',
        swatchHex: '#5C3824',
        productImages: [],
      },
    ],
    dimensions: {
      customizable: true,
      note: 'Made to your measurements',
    },
    indoorOutdoor: 'indoor',
    care: 'Wipe with a dry cotton cloth. Avoid standing moisture.',
    downloads: [],
    relatedSpaces: [],
    relatedProducts: [],
    featured: false,
    isPreviewAsset: false,
    price: undefined,
    priceCurrency: 'PHP',
    priceNote: 'Made to order — message for a free quote',
  };
}

export function ProductFormModal({
  open,
  mode,
  product,
  onClose,
  onSaved,
  onError,
}: ProductFormModalProps) {
  const isEdit = mode === 'edit' && Boolean(product);
  const [form, setForm] = useState<Product>(createEmptyProduct);
  const [slugTouched, setSlugTouched] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploadingFinishIdx, setUploadingFinishIdx] = useState<number | null>(null);
  const [urlInputs, setUrlInputs] = useState<Record<number, string>>({});
  const [activeTab, setActiveTab] = useState<string>('section-basics');

  const scrollBodyRef = useRef<HTMLFormElement | null>(null);
  const galleryInputRefs = useRef<Record<number, HTMLInputElement | null>>({});
  const cameraInputRefs = useRef<Record<number, HTMLInputElement | null>>({});

  useEffect(() => {
    if (!open) return;
    setActiveTab('section-basics');
    if (product) {
      const cloned = structuredClone(product);
      if (mode === 'create') {
        cloned.name = `${cloned.name} (Copy)`;
        cloned.slug = slugify(cloned.name);
        cloned.sku = cloned.sku ? `${cloned.sku}-COPY` : '';
        cloned.featured = false;
        setSlugTouched(false);
      } else {
        setSlugTouched(true);
      }
      setForm(cloned);
    } else {
      setForm(createEmptyProduct());
      setSlugTouched(false);
    }
    setUrlInputs({});
  }, [open, product, mode]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const scrollToSection = (sectionId: string) => {
    setActiveTab(sectionId);
    const container = scrollBodyRef.current;
    const target = document.getElementById(sectionId);
    if (!container || !target) return;
    const top = target.offsetTop - container.offsetTop - 8;
    container.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  };

  const updateField = <K extends keyof Product>(key: K, value: Product[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleNameChange = (name: string) => {
    setForm((prev) => ({
      ...prev,
      name,
      slug: !isEdit && !slugTouched ? slugify(name) : prev.slug,
    }));
  };

  const handleCategoryChange = (category: CategorySlug) => {
    const cat = CATEGORIES.find((c) => c.slug === category);
    setForm((prev) => ({
      ...prev,
      category,
      collection:
        !isEdit || CATEGORIES.some((c) => c.name === prev.collection)
          ? cat?.name ?? prev.collection
          : prev.collection,
    }));
  };

  const toggleMaterial = (slug: string) => {
    setForm((prev) => {
      const exists = prev.materials.includes(slug);
      return {
        ...prev,
        materials: exists
          ? prev.materials.filter((m) => m !== slug)
          : [...prev.materials, slug],
      };
    });
  };

  const addFinish = () => {
    const id = `finish-${Date.now().toString().slice(-4)}`;
    const next: ProductFinish = {
      id,
      name: 'New Finish',
      materialGroup: 'Solid Wood',
      swatchImage:
        form.finishes[0]?.productImages[0]?.src ??
        '/images/quadros/dining-sets/solid-wood-dining-set-8-seater-indoor.jpg',
      swatchHex: '#5C3824',
      productImages: [],
    };
    setForm((prev) => ({ ...prev, finishes: [...prev.finishes, next] }));
  };

  const removeFinish = (idx: number) => {
    if (form.finishes.length <= 1) return;
    setForm((prev) => ({
      ...prev,
      finishes: prev.finishes.filter((_, i) => i !== idx),
    }));
  };

  const updateFinish = (idx: number, patch: Partial<ProductFinish>) => {
    setForm((prev) => ({
      ...prev,
      finishes: prev.finishes.map((f, i) => (i === idx ? { ...f, ...patch } : f)),
    }));
  };

  const handleUploadFiles = async (finishIdx: number, files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploadingFinishIdx(finishIdx);
    try {
      const uploaded: { src: string; cropMode: CropMode; alt: string }[] = [];
      for (const rawFile of Array.from(files)) {
        const compressed = await compressImageForUpload(rawFile);
        const fd = new FormData();
        fd.append('file', compressed);
        const res = await fetch('/api/admin/upload', {
          method: 'POST',
          body: fd,
        });
        const data = (await res.json()) as { url?: string; error?: string };
        if (!res.ok || !data.url) {
          throw new Error(data.error || 'Upload failed');
        }
        uploaded.push({
          src: data.url,
          cropMode: 'clean',
          alt: form.name || 'Custom wood furniture by QUADROS',
        });
      }

      setForm((prev) => ({
        ...prev,
        finishes: prev.finishes.map((f, i) => {
          if (i !== finishIdx) return f;
          const nextImages = [...f.productImages, ...uploaded];
          return {
            ...f,
            swatchImage: nextImages[0]?.src ?? f.swatchImage,
            productImages: nextImages,
          };
        }),
      }));
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Photo upload failed');
    } finally {
      setUploadingFinishIdx(null);
    }
  };

  const addPhotoByUrl = (finishIdx: number) => {
    const raw = (urlInputs[finishIdx] ?? '').trim();
    if (!raw) return;
    setForm((prev) => ({
      ...prev,
      finishes: prev.finishes.map((f, i) => {
        if (i !== finishIdx) return f;
        const nextImages = [
          ...f.productImages,
          {
            src: raw,
            cropMode: 'clean' as CropMode,
            alt: prev.name || 'Custom wood furniture by QUADROS',
          },
        ];
        return {
          ...f,
          swatchImage: nextImages[0]?.src ?? f.swatchImage,
          productImages: nextImages,
        };
      }),
    }));
    setUrlInputs((prev) => ({ ...prev, [finishIdx]: '' }));
  };

  const removePhoto = (finishIdx: number, photoIdx: number) => {
    setForm((prev) => ({
      ...prev,
      finishes: prev.finishes.map((f, i) => {
        if (i !== finishIdx) return f;
        const nextImages = f.productImages.filter((_, pIdx) => pIdx !== photoIdx);
        return {
          ...f,
          swatchImage: nextImages[0]?.src ?? f.swatchImage,
          productImages: nextImages,
        };
      }),
    }));
  };

  const movePhoto = (finishIdx: number, photoIdx: number, dir: -1 | 1) => {
    setForm((prev) => ({
      ...prev,
      finishes: prev.finishes.map((f, i) => {
        if (i !== finishIdx) return f;
        const targetIdx = photoIdx + dir;
        if (targetIdx < 0 || targetIdx >= f.productImages.length) return f;
        const nextImages = [...f.productImages];
        const [item] = nextImages.splice(photoIdx, 1);
        nextImages.splice(targetIdx, 0, item);
        return {
          ...f,
          swatchImage: nextImages[0]?.src ?? f.swatchImage,
          productImages: nextImages,
        };
      }),
    }));
  };

  const updatePhotoMeta = (
    finishIdx: number,
    photoIdx: number,
    patch: { alt?: string; cropMode?: CropMode }
  ) => {
    setForm((prev) => ({
      ...prev,
      finishes: prev.finishes.map((f, i) => {
        if (i !== finishIdx) return f;
        return {
          ...f,
          productImages: f.productImages.map((img, pIdx) =>
            pIdx === photoIdx ? { ...img, ...patch } : img
          ),
        };
      }),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.sku.trim()) {
      onError('Piece Name and SKU are required.');
      return;
    }

    setSaving(true);
    try {
      const endpoint = isEdit
        ? `/api/admin/products/${encodeURIComponent(product!.slug)}`
        : '/api/admin/products';
      const method = isEdit ? 'PUT' : 'POST';

      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = (await res.json()) as { product?: Product; error?: string };
      if (!res.ok || !data.product) {
        throw new Error(data.error || 'Failed to save piece');
      }

      onSaved(data.product, isEdit ? 'edit' : 'create');
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Failed to save piece');
    } finally {
      setSaving(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-black-q/65 backdrop-blur-xs"
          />

          <motion.div
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-label={isEdit ? `Edit ${product?.name}` : 'Add New Piece'}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3, ease: EASE_SETTLE }}
            className="relative z-10 flex h-[100dvh] sm:h-auto sm:max-h-[92vh] w-full sm:max-w-4xl flex-col bg-mist text-ink sm:border-[3px] sm:border-black-q shadow-2xl"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-[var(--q-line)] bg-paper px-4 sm:px-8 py-3.5 sm:py-4 shrink-0">
              <div className="min-w-0 pr-3">
                <p className="type-mono text-ink-muted uppercase truncate">
                  {isEdit
                    ? `Editing · ${product?.sku}`
                    : product
                      ? 'Duplicating Design'
                      : 'New Catalog Piece'}
                </p>
                <h2 className="type-card text-ink mt-0.5 truncate">
                  {isEdit ? form.name || 'Edit Piece' : product ? 'Duplicate Piece' : 'Add Piece'}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="btn-icon inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[var(--q-line)] sm:border-transparent text-ink cursor-pointer shrink-0"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Quick-Jump Tabs */}
            <div className="flex items-center gap-1.5 border-b border-[var(--q-line)] bg-mist-deep/50 px-4 sm:px-8 py-2 overflow-x-auto no-scrollbar shrink-0">
              {SECTION_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => scrollToSection(tab.id)}
                  className={`min-h-[36px] px-3.5 type-mono uppercase shrink-0 border transition-colors cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-black-q text-paper border-black-q'
                      : 'border-[var(--q-line)] bg-paper text-ink-muted hover:text-ink'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Form Body */}
            <form
              ref={scrollBodyRef}
              onSubmit={handleSubmit}
              className="flex-1 overflow-y-auto px-4 sm:px-8 py-5 sm:py-6 space-y-8"
            >
              {/* 1. Basic Details */}
              <section id="section-basics" className="space-y-4">
                <h3 className="type-mono text-grain uppercase border-b border-[var(--q-line)] pb-2">
                  1 · Basic Details
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block type-mono text-ink-muted uppercase">Piece Name *</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => handleNameChange(e.target.value)}
                      placeholder="e.g. Live Edge Dining Set"
                      className="w-full min-h-[46px] border border-[var(--q-line)] bg-paper px-3 text-base sm:text-sm text-ink focus:border-grain focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block type-mono text-ink-muted uppercase">SKU *</label>
                    <input
                      type="text"
                      required
                      value={form.sku}
                      onChange={(e) => updateField('sku', e.target.value)}
                      placeholder="e.g. QDR-DS-04"
                      className="w-full min-h-[46px] border border-[var(--q-line)] bg-paper px-3 text-base sm:text-sm text-ink focus:border-grain focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block type-mono text-ink-muted uppercase">URL Slug</label>
                    <input
                      type="text"
                      value={form.slug}
                      onChange={(e) => {
                        setSlugTouched(true);
                        updateField('slug', slugify(e.target.value));
                      }}
                      placeholder="auto-generated-from-name"
                      className="w-full min-h-[46px] border border-[var(--q-line)] bg-mist-deep/60 px-3 text-base sm:text-sm font-mono text-ink focus:border-grain focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block type-mono text-ink-muted uppercase">Category *</label>
                    <select
                      value={form.category}
                      onChange={(e) => handleCategoryChange(e.target.value as CategorySlug)}
                      className="w-full min-h-[46px] border border-[var(--q-line)] bg-paper px-3 text-base sm:text-sm text-ink focus:border-grain focus:outline-none"
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c.slug} value={c.slug}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block type-mono text-ink-muted uppercase">Collection Label</label>
                    <input
                      type="text"
                      value={form.collection}
                      onChange={(e) => updateField('collection', e.target.value)}
                      placeholder="e.g. Dining Sets"
                      className="w-full min-h-[46px] border border-[var(--q-line)] bg-paper px-3 text-base sm:text-sm text-ink focus:border-grain focus:outline-none"
                    />
                  </div>

                  <div className="flex items-end pb-1">
                    <label className="inline-flex items-center gap-3 cursor-pointer select-none min-h-[46px] w-full border border-[var(--q-line)] sm:border-transparent px-3 sm:px-0">
                      <input
                        type="checkbox"
                        checked={Boolean(form.featured)}
                        onChange={(e) => updateField('featured', e.target.checked)}
                        className="h-5 w-5 accent-grain"
                      />
                      <span className="type-label text-ink">
                        Feature on Home Page
                      </span>
                    </label>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block type-mono text-ink-muted uppercase">Story / Description (≤ 40 words)</label>
                  <textarea
                    rows={3}
                    value={form.story}
                    onChange={(e) => updateField('story', e.target.value)}
                    placeholder="Honest description of the wood, joinery, and finish..."
                    className="w-full border border-[var(--q-line)] bg-paper p-3 text-base sm:text-sm text-ink focus:border-grain focus:outline-none"
                  />
                </div>
              </section>

              {/* 2. Pricing */}
              <section id="section-pricing" className="space-y-4">
                <h3 className="type-mono text-grain uppercase border-b border-[var(--q-line)] pb-2">
                  2 · Pricing
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block type-mono text-ink-muted uppercase">
                      Price (PHP) — blank for &ldquo;Made to order&rdquo;
                    </label>
                    <input
                      type="number"
                      inputMode="numeric"
                      min={0}
                      step={100}
                      value={form.price ?? ''}
                      onChange={(e) => {
                        const raw = e.target.value;
                        updateField('price', raw === '' ? undefined : Number(raw));
                      }}
                      placeholder="Leave blank for quote on request"
                      className="w-full min-h-[46px] border border-[var(--q-line)] bg-paper px-3 text-base sm:text-sm text-ink focus:border-grain focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block type-mono text-ink-muted uppercase">Price Note (Optional)</label>
                    <input
                      type="text"
                      value={form.priceNote ?? ''}
                      onChange={(e) => updateField('priceNote', e.target.value)}
                      placeholder="e.g. Made to order — message for a free quote"
                      className="w-full min-h-[46px] border border-[var(--q-line)] bg-paper px-3 text-base sm:text-sm text-ink focus:border-grain focus:outline-none"
                    />
                  </div>
                </div>
              </section>

              {/* 3. Photos & Finishes */}
              <section id="section-photos" className="space-y-4">
                <div className="flex items-center justify-between border-b border-[var(--q-line)] pb-2">
                  <h3 className="type-mono text-grain uppercase">3 · Photos &amp; Finishes</h3>
                  <button
                    type="button"
                    onClick={addFinish}
                    className="inline-flex min-h-[36px] items-center gap-1.5 type-mono text-ink hover:text-grain cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add Finish</span>
                  </button>
                </div>

                <div className="space-y-6">
                  {form.finishes.map((finish, fIdx) => (
                    <div
                      key={`${finish.id}-${fIdx}`}
                      className="border border-[var(--q-line)] bg-paper p-3.5 sm:p-5 space-y-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="type-mono text-ink-muted">FINISH #{fIdx + 1}</span>
                        {form.finishes.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeFinish(fIdx)}
                            className="inline-flex min-h-[36px] items-center gap-1 type-mono text-ink-muted hover:text-ink cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>Remove Finish</span>
                          </button>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="space-y-1">
                          <label className="block type-mono text-ink-muted uppercase">Finish Name</label>
                          <input
                            type="text"
                            value={finish.name}
                            onChange={(e) => updateFinish(fIdx, { name: e.target.value })}
                            className="w-full min-h-[44px] border border-[var(--q-line)] bg-mist px-3 text-base sm:text-sm text-ink focus:border-grain focus:outline-none"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="block type-mono text-ink-muted uppercase">Material Group</label>
                          <select
                            value={finish.materialGroup}
                            onChange={(e) =>
                              updateFinish(fIdx, {
                                materialGroup: e.target.value as ProductFinish['materialGroup'],
                              })
                            }
                            className="w-full min-h-[44px] border border-[var(--q-line)] bg-mist px-3 text-base sm:text-sm text-ink focus:border-grain focus:outline-none"
                          >
                            <option value="Solid Wood">Solid Wood</option>
                            <option value="Upholstery">Upholstery</option>
                            <option value="Metal & Hardware">Metal &amp; Hardware</option>
                          </select>
                        </div>

                        <div className="space-y-1">
                          <label className="block type-mono text-ink-muted uppercase">Swatch Color</label>
                          <div className="flex items-center gap-2">
                            <input
                              type="color"
                              value={finish.swatchHex}
                              onChange={(e) => updateFinish(fIdx, { swatchHex: e.target.value })}
                              className="h-11 w-12 cursor-pointer border border-[var(--q-line)] bg-mist p-1"
                            />
                            <input
                              type="text"
                              value={finish.swatchHex}
                              onChange={(e) => updateFinish(fIdx, { swatchHex: e.target.value })}
                              className="w-full min-h-[44px] border border-[var(--q-line)] bg-mist px-3 text-base sm:text-sm font-mono text-ink focus:border-grain focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Camera + Gallery Upload */}
                      <div className="space-y-2.5 pt-1">
                        <input
                          ref={(el) => {
                            cameraInputRefs.current[fIdx] = el;
                          }}
                          type="file"
                          accept="image/*"
                          capture="environment"
                          className="hidden"
                          onChange={(e) => {
                            void handleUploadFiles(fIdx, e.target.files);
                            e.target.value = '';
                          }}
                        />
                        <input
                          ref={(el) => {
                            galleryInputRefs.current[fIdx] = el;
                          }}
                          type="file"
                          accept="image/jpeg,image/png,image/webp,image/avif"
                          multiple
                          className="hidden"
                          onChange={(e) => {
                            void handleUploadFiles(fIdx, e.target.files);
                            e.target.value = '';
                          }}
                        />

                        <div className="grid grid-cols-2 sm:flex gap-2.5">
                          <button
                            type="button"
                            onClick={() => cameraInputRefs.current[fIdx]?.click()}
                            disabled={uploadingFinishIdx === fIdx}
                            className="btn-primary inline-flex min-h-[48px] items-center justify-center gap-2 px-4 type-label cursor-pointer disabled:opacity-50"
                          >
                            {uploadingFinishIdx === fIdx ? (
                              <>
                                <Loader2 className="h-4 w-4 animate-spin" />
                                <span>Uploading...</span>
                              </>
                            ) : (
                              <>
                                <Camera className="h-4 w-4" />
                                <span>Take Photo</span>
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => galleryInputRefs.current[fIdx]?.click()}
                            disabled={uploadingFinishIdx === fIdx}
                            className="btn-outline inline-flex min-h-[48px] items-center justify-center gap-2 border border-black-q px-4 type-label text-ink cursor-pointer disabled:opacity-50"
                          >
                            <ImageIcon className="h-4 w-4" />
                            <span>Gallery</span>
                          </button>
                        </div>

                        <div className="flex gap-2">
                          <div className="relative flex-1">
                            <LinkIcon className="h-3.5 w-3.5 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <input
                              type="text"
                              value={urlInputs[fIdx] ?? ''}
                              onChange={(e) =>
                                setUrlInputs((prev) => ({ ...prev, [fIdx]: e.target.value }))
                              }
                              placeholder="Or paste /images/quadros/... path"
                              className="w-full min-h-[44px] border border-[var(--q-line)] bg-mist pl-8 pr-3 text-base sm:text-sm text-ink focus:border-grain focus:outline-none"
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() => addPhotoByUrl(fIdx)}
                            className="btn-icon border border-[var(--q-line)] px-4 type-mono text-ink cursor-pointer"
                          >
                            Add
                          </button>
                        </div>
                      </div>

                      {/* Photo Grid */}
                      {finish.productImages.length === 0 ? (
                        <p className="type-mono text-ink-muted py-2">
                          No photos yet. Tap Take Photo or Gallery above.
                        </p>
                      ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-1">
                          {finish.productImages.map((img, pIdx) => (
                            <div
                              key={`${img.src}-${pIdx}`}
                              className="border border-[var(--q-line)] bg-mist p-2.5 space-y-2"
                            >
                              <div className="relative aspect-[4/3] w-full overflow-hidden bg-mist-deep">
                                <PreviewImage
                                  src={img.src}
                                  alt={img.alt}
                                  cropMode={img.cropMode}
                                  objectPosition={img.objectPosition}
                                  sizes="240px"
                                />
                                {pIdx === 0 && (
                                  <span className="absolute top-2 left-2 bg-black-q/85 text-paper px-2 py-0.5 type-mono text-[10px]">
                                    PRIMARY
                                  </span>
                                )}
                              </div>

                              <input
                                type="text"
                                value={img.alt}
                                onChange={(e) =>
                                  updatePhotoMeta(fIdx, pIdx, { alt: e.target.value })
                                }
                                placeholder="Image alt text"
                                className="w-full min-h-[38px] border border-[var(--q-line)] bg-paper px-2.5 text-base sm:text-xs text-ink focus:border-grain focus:outline-none"
                              />

                              <div className="flex items-center justify-between gap-1.5">
                                <select
                                  value={img.cropMode}
                                  onChange={(e) =>
                                    updatePhotoMeta(fIdx, pIdx, {
                                      cropMode: e.target.value as CropMode,
                                    })
                                  }
                                  className="min-h-[38px] border border-[var(--q-line)] bg-paper px-2 type-mono text-xs text-ink"
                                >
                                  <option value="clean">Clean</option>
                                  <option value="wood-framed">Framed Crop</option>
                                  <option value="bottom-bar">Top Focus</option>
                                </select>

                                <div className="flex items-center gap-1">
                                  <button
                                    type="button"
                                    disabled={pIdx === 0}
                                    onClick={() => movePhoto(fIdx, pIdx, -1)}
                                    aria-label="Move photo left"
                                    className="btn-icon inline-flex h-10 w-10 items-center justify-center border border-[var(--q-line)] text-ink disabled:opacity-30 cursor-pointer"
                                  >
                                    <ArrowLeft className="h-3.5 w-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    disabled={pIdx === finish.productImages.length - 1}
                                    onClick={() => movePhoto(fIdx, pIdx, 1)}
                                    aria-label="Move photo right"
                                    className="btn-icon inline-flex h-10 w-10 items-center justify-center border border-[var(--q-line)] text-ink disabled:opacity-30 cursor-pointer"
                                  >
                                    <ArrowRight className="h-3.5 w-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => removePhoto(fIdx, pIdx)}
                                    aria-label="Remove photo"
                                    className="btn-icon inline-flex h-10 w-10 items-center justify-center border border-[var(--q-line)] text-ink-muted hover:text-ink cursor-pointer"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              {/* 4. Dimensions, Materials & Care */}
              <section id="section-specs" className="space-y-4">
                <h3 className="type-mono text-grain uppercase border-b border-[var(--q-line)] pb-2">
                  4 · Dimensions, Materials &amp; Care
                </h3>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="space-y-1">
                    <label className="block type-mono text-ink-muted uppercase">Width (cm opt)</label>
                    <input
                      type="number"
                      inputMode="numeric"
                      min={0}
                      value={form.dimensions.w ?? ''}
                      onChange={(e) =>
                        updateField('dimensions', {
                          ...form.dimensions,
                          w: e.target.value ? Number(e.target.value) : undefined,
                        })
                      }
                      placeholder="Custom"
                      className="w-full min-h-[44px] border border-[var(--q-line)] bg-paper px-3 text-base sm:text-sm text-ink focus:border-grain focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block type-mono text-ink-muted uppercase">Depth (cm opt)</label>
                    <input
                      type="number"
                      inputMode="numeric"
                      min={0}
                      value={form.dimensions.d ?? ''}
                      onChange={(e) =>
                        updateField('dimensions', {
                          ...form.dimensions,
                          d: e.target.value ? Number(e.target.value) : undefined,
                        })
                      }
                      placeholder="Custom"
                      className="w-full min-h-[44px] border border-[var(--q-line)] bg-paper px-3 text-base sm:text-sm text-ink focus:border-grain focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block type-mono text-ink-muted uppercase">Height (cm opt)</label>
                    <input
                      type="number"
                      inputMode="numeric"
                      min={0}
                      value={form.dimensions.h ?? ''}
                      onChange={(e) =>
                        updateField('dimensions', {
                          ...form.dimensions,
                          h: e.target.value ? Number(e.target.value) : undefined,
                        })
                      }
                      placeholder="Custom"
                      className="w-full min-h-[44px] border border-[var(--q-line)] bg-paper px-3 text-base sm:text-sm text-ink focus:border-grain focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block type-mono text-ink-muted uppercase">Seat H (opt)</label>
                    <input
                      type="number"
                      inputMode="numeric"
                      min={0}
                      value={form.dimensions.seatH ?? ''}
                      onChange={(e) =>
                        updateField('dimensions', {
                          ...form.dimensions,
                          seatH: e.target.value ? Number(e.target.value) : undefined,
                        })
                      }
                      placeholder="—"
                      className="w-full min-h-[44px] border border-[var(--q-line)] bg-paper px-3 text-base sm:text-sm text-ink focus:border-grain focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
                  <label className="inline-flex items-center gap-3 cursor-pointer select-none min-h-[44px]">
                    <input
                      type="checkbox"
                      checked={form.dimensions.customizable}
                      onChange={(e) =>
                        updateField('dimensions', {
                          ...form.dimensions,
                          customizable: e.target.checked,
                        })
                      }
                      className="h-5 w-5 accent-grain"
                    />
                    <span className="text-sm text-ink">Made to your measurements</span>
                  </label>

                  <div className="flex items-center gap-2">
                    <span className="type-mono text-ink-muted">LEAD (WKS):</span>
                    <input
                      type="number"
                      inputMode="numeric"
                      min={1}
                      value={form.leadTime?.min ?? ''}
                      placeholder="—"
                      onChange={(e) => {
                        const val = e.target.value ? Number(e.target.value) : undefined;
                        updateField(
                          'leadTime',
                          val
                            ? {
                                min: val,
                                max: form.leadTime?.max ?? val + 2,
                                unit: 'weeks',
                              }
                            : undefined
                        );
                      }}
                      className="w-16 min-h-[42px] border border-[var(--q-line)] bg-paper px-2 text-base sm:text-sm text-ink"
                    />
                    <span className="text-ink-muted">–</span>
                    <input
                      type="number"
                      inputMode="numeric"
                      min={1}
                      value={form.leadTime?.max ?? ''}
                      placeholder="—"
                      onChange={(e) => {
                        const val = e.target.value ? Number(e.target.value) : undefined;
                        updateField(
                          'leadTime',
                          val
                            ? {
                                min: form.leadTime?.min ?? Math.max(1, val - 2),
                                max: val,
                                unit: 'weeks',
                              }
                            : undefined
                        );
                      }}
                      className="w-16 min-h-[42px] border border-[var(--q-line)] bg-paper px-2 text-base sm:text-sm text-ink"
                    />
                  </div>

                  <select
                    value={form.indoorOutdoor}
                    onChange={(e) =>
                      updateField(
                        'indoorOutdoor',
                        e.target.value as 'indoor' | 'covered-outdoor'
                      )
                    }
                    className="min-h-[44px] border border-[var(--q-line)] bg-paper px-3 text-base sm:text-sm text-ink"
                  >
                    <option value="indoor">Indoor Use</option>
                    <option value="covered-outdoor">Covered Outdoor</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <span className="block type-mono text-ink-muted uppercase">Materials</span>
                  <div className="flex flex-wrap gap-2">
                    {MATERIALS.map((mat) => {
                      const active = form.materials.includes(mat.slug);
                      return (
                        <button
                          key={mat.slug}
                          type="button"
                          onClick={() => toggleMaterial(mat.slug)}
                          className={`min-h-[40px] px-3.5 type-mono border transition-colors cursor-pointer ${
                            active
                              ? 'bg-black-q text-paper border-black-q'
                              : 'border-[var(--q-line)] bg-paper text-ink-muted hover:text-ink'
                          }`}
                        >
                          {mat.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block type-mono text-ink-muted uppercase">Care Instructions</label>
                  <textarea
                    rows={2}
                    value={form.care}
                    onChange={(e) => updateField('care', e.target.value)}
                    className="w-full border border-[var(--q-line)] bg-paper p-3 text-base sm:text-sm text-ink focus:border-grain focus:outline-none"
                  />
                </div>
              </section>

              {/* Sticky Footer */}
              <div
                className="sticky bottom-0 -mx-4 sm:-mx-8 px-4 sm:px-8 pt-3.5 border-t border-[var(--q-line)] bg-paper grid grid-cols-2 sm:flex sm:items-center sm:justify-end gap-3"
                style={{ paddingBottom: 'calc(14px + env(safe-area-inset-bottom))' }}
              >
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-outline min-h-[48px] px-6 border border-black-q text-ink type-label cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="btn-primary min-h-[48px] px-7 type-label inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                  <span>{isEdit ? 'Save Changes' : 'Create Piece'}</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
