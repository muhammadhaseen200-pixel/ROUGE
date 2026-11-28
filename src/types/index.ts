export type Category =
  | 'Oversized T-Shirts'
  | 'Hoodies & Jackets'
  | 'Wide-Leg Pants';

export type Size = 'S' | 'M' | 'L' | 'XL' | 'XXL';

export type RouteView =
  | { page: 'home' }
  | { page: 'shop'; initialCategory?: Category | 'All'; onlyNewArrivals?: boolean }
  | { page: 'collections' }
  | { page: 'product'; slug: string }
  | { page: 'about' };

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Category;
  release: 'Drop 1';
  priceOMR?: number;
  sizes: Size[];
  summary: string;
  description: string;
  fit: string;
  colorway: string;
  isNewArrival: boolean;
  isFeatured: boolean;
  images: string[];
}
