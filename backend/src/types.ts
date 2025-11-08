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
  bestSeller?: boolean;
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
  minimumHours?: number;
  category?: string;
  bestSeller?: boolean;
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
  bestSeller?: boolean;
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

export interface WaterSport extends BaseEntity {
  name: string;
  description: string;
  priceFrom: number;
  currency: string;
  duration?: string;
  featuredImage: string;
  gallery: string[];
  highlights?: string[];
  category?: string;
  bestSeller?: boolean;
}

