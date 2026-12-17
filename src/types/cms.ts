export type BuiltInPageId =
  | 'home'
  | 'services'
  | 'gallery'
  | 'estimator'
  | 'coverage'
  | 'articles'
  | 'contact';

export interface SiteSettings {
  brandName: string;
  ownerName: string;
  phone: string;
  email: string;
  availabilityEn: string;
  availabilityAr: string;
  locationAddressEn: string;
  locationAddressAr: string;
  googleMapsUrl?: string;
}

export interface PageSeoConfig {
  pageId: BuiltInPageId;
  title: string;
  metaDescription: string;
  keywords: string;
  ogTitle: string;
  ogDescription: string;
}

export interface CmsPageRecord {
  id: string;
  slug: string;
  pageType: 'page' | 'article';
  titleEn: string;
  titleAr?: string;
  excerptEn?: string;
  excerptAr?: string;
  contentEn: string;
  contentAr?: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords?: string;
  coverImage?: string;
  published: boolean;
  authorName: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ScrapRateRecord {
  categoryId: string;
  labelEn: string;
  labelAr: string;
  unitEn: string;
  unitAr: string;
  minRateSar: number;
  maxRateSar: number;
}

export interface YardMediaRecord {
  id: string;
  category: 'ac' | 'kitchen' | 'appliances' | 'metals';
  titleEn: string;
  titleAr?: string;
  metaEn?: string;
  metaAr?: string;
  imageUrl: string;
  published: boolean;
}

export interface PickupInquiryRecord {
  id: string;
  name: string;
  phone: string;
  email?: string;
  district: string;
  material: string;
  details?: string;
  photoDataUrl?: string;
  status: 'new' | 'contacted' | 'completed';
  adminNote?: string;
  createdAt?: string;
  updatedAt?: string;
}
