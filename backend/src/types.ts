export interface BaseEntity {
  id: string;
  slug: string;
}

export interface Service extends BaseEntity {
  name: string;
  location?: string;
  shortDescription: string;
  description: string;
  priceFrom: number;
  currency: string;
  duration?: string;
  featuredImage: string;
  gallery: string[];
  highlights?: string[];
  category?: string;
}

export interface Yacht extends BaseEntity {
  name: string;
  capacity: number;
  pricePerHour: number;
  currency: string;
  length?: string;
  buildYear?: number;
  crew?: string;
  description: string;
  featuredImage: string;
  gallery: string[];
  amenities?: string[];
  availabilityStatus: 'available' | 'unavailable' | 'maintenance';
}

export interface Car extends BaseEntity {
  name: string;
  brand?: string;
  pricePerDay: number;
  currency: string;
  available: boolean;
  transmission?: string;
  seats?: number;
  description: string;
  featuredImage: string;
  gallery: string[];
  features?: string[];
}

export interface BlogPost extends BaseEntity {
  title: string;
  excerpt: string;
  content: string;
  author?: string;
  publishedAt: string;
  featuredImage: string;
  tags?: string[];
}

