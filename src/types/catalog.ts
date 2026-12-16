import type { CropMode } from '@/components/ui/PreviewImage';

export type CategorySlug =
  | 'dining-sets'
  | 'live-edge-tables'
  | 'bed-frames'
  | 'upholstery'
  | 'doors-and-jambs'
  | 'modular-cabinets'
  | 'interior-fit-outs'
  | 'custom-pieces';

export interface CategoryDefinition {
  slug: CategorySlug;
  name: string;
  hasMedia: boolean;
  previewImage?: string;
  imagePosition?: string;
  cropMode: CropMode;
  shortNote: string;
}

export interface ProductFinish {
  id: string;
  name: string;
  materialGroup: 'Solid Wood' | 'Upholstery' | 'Metal & Hardware';
  swatchImage?: string;
  swatchHex: string;
  productImages: {
    src: string;
    cropMode: CropMode;
    objectPosition?: string;
    alt: string;
  }[];
}

export interface Product {
  slug: string;
  sku: string;
  name: string;
  collection: string;
  category: CategorySlug;
  story: string; // max 40 words
  materials: string[];
  finishes: ProductFinish[];
  dimensions: {
    w?: number;
    d?: number;
    h?: number;
    seatH?: number;
    customizable: boolean;
    note?: string;
  };
  weightKg?: number;
  leadTime?: {
    min: number;
    max: number;
    unit: 'weeks';
  };
  indoorOutdoor: 'indoor' | 'covered-outdoor';
  care: string;
  downloads: {
    label: string;
    format: 'PDF' | 'DWG' | '3D';
    url: string | null;
  }[];
  relatedSpaces: string[];
  relatedProducts: string[];
  featured?: boolean;
  isPreviewAsset?: boolean;
  price?: number;
  priceCurrency?: string;
  priceNote?: string;
}

export interface Space {
  slug: string;
  title: string;
  scope: string;
  location?: string;
  year?: string;
  architectCredit?: string;
  heroImage: string;
  objectPosition?: string;
  cropMode: CropMode;
  gallery: {
    src: string;
    cropMode: CropMode;
    objectPosition?: string;
    caption: string;
  }[];
  summary: string;
  productSlugs: string[];
}

export interface MaterialItem {
  slug: string;
  name: string;
  group: 'Solid Wood' | 'Upholstery' | 'Finishes & Laminates' | 'Metal & Hardware';
  origin: string;
  lightBehavior: string;
  care: string;
  confirmNote: string;
  swatchHex: string;
  swatchImage?: string;
}

export interface BrandContact {
  name: string;
  wordmark: string;
  descriptor: string;
  tagline: string;
  positioning: string;
  primaryCta: string;
  address: string;
  hours: string;
  phone: string;
  phoneHref: string;
  viberUrl: string;
  email: string;
  messengerUrl: string;
  facebookUrl: string;
  instagramHandle: string;
  instagramUrl: string;
  tiktokHandle: string;
  tiktokUrl: string;
  googleMapsUrl: string;
}
