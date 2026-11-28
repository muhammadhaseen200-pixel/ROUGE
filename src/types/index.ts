export type Category =
  | 'Oversized T-Shirts'
  | 'Baggy Jeans'
  | 'Cargo Pants'
  | 'Streetwear Shirts'
  | 'Accessories';

export type Size = 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'One Size';

export type RouteView =
  | { page: 'home' }
  | { page: 'shop'; initialCategory?: Category | 'All'; onlyNewArrivals?: boolean; initialCapsule?: string }
  | { page: 'collections' }
  | { page: 'product'; slug: string }
  | { page: 'about' }
  | { page: 'contact' }
  | { page: 'checkout' };

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Category;
  capsule: 'Drop 01 · Al Hajar Concrete' | 'Drop 02 · Nocturne Utility';
  priceOMR: number;
  sizes: Size[];
  summary: string;
  description: string;
  material: string;
  fit: string;
  care: string;
  colorway: string;
  isNewArrival: boolean;
  isFeatured: boolean;
  stockNote?: string;
  /**
   * Primary and gallery photography URLs.
   * Replace paths in src/data/products.ts to swap in campaign or studio shoots.
   */
  images: string[];
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  category: Category;
  priceOMR: number;
  size: Size;
  quantity: number;
  image: string;
  colorway: string;
}

export interface OrderReceipt {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  email: string;
  phone: string;
  governorate: string;
  address: string;
  deliveryMethod: 'Muscat Same-Day Courier' | 'Oman Standard Dispatch';
  items: CartItem[];
  subtotalOMR: number;
  shippingOMR: number;
  totalOMR: number;
}
