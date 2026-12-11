import type { CropMode } from '@/components/ui/PreviewImage';

export type CategorySlug =
  | 'dining-sets'
  | 'dining-tables'
  | 'dining-chairs'
  | 'buffet-cabinets'
  | 'bed-frames'
  | 'sofa-sets'
  | 'accent-chairs'
  | 'bar-chairs'
  | 'coffee-table-sets'
  | 'center-tables'
  | 'side-tables'
  | 'hallway-console-tables'
  | 'tv-console-tables'
  | 'office-tables'
  | 'modular-cabinets'
  | 'doors';

export interface CategoryDefinition {
  slug: CategorySlug;
  name: string;
  previewImage: string;
  cropMode: CropMode;
  shortNote: string;
}

export interface ProductFinish {
  id: string;
  name: string;
  materialGroup: 'Timber' | 'Upholstery' | 'Metal & Glass';
  swatchImage: string;
  swatchHex: string;
  productImages: {
    src: string;
    cropMode: CropMode;
    alt: string;
  }[];
}

export interface Product {
  slug: string;
  sku: string;
  name: string;
  collection: string;
  designerSlug: string;
  category: CategorySlug;
  story: string; // max 40 words
  materials: string[];
  finishes: ProductFinish[];
  dimensions: {
    w: number;
    d: number;
    h: number;
    seatH?: number;
    customizable: boolean;
  };
  weightKg?: number;
  leadTime: {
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
  location: string;
  year: string;
  architectCredit: string;
  heroImage: string;
  cropMode: CropMode;
  gallery: { src: string; cropMode: CropMode; caption: string }[];
  summary: string;
  productSlugs: string[];
}

export interface Designer {
  slug: string;
  name: string;
  role: string;
  location: string;
  portrait: string;
  cropMode: CropMode;
  bio: string;
  productSlugs: string[];
}

export interface MaterialItem {
  slug: string;
  name: string;
  group: 'Timber' | 'Upholstery' | 'Metal & Glass';
  origin: string;
  lightBehavior: string;
  care: string;
  swatchHex: string;
  swatchImage?: string;
}

export interface Showroom {
  name: string;
  city: string;
  address: string;
  hours: string;
  phones: string[];
  whatsappNumber: string;
  messengerUrl: string;
  facebookUrl: string;
  googleMapsUrl: string;
}
