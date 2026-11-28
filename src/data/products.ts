import { Product } from '../types';

/**
 * RØGUE Drop 1 Catalogue (Muscat, Oman)
 * Product photography sourced from Drop 1 lookbook PDF (/assets/drop1/)
 * Pricing: Base price + 2.00 OMR markup
 */
export const CATEGORIES = [
  'All',
  'Oversized T-Shirts',
  'Hoodies & Jackets',
  'Wide-Leg Pants',
] as const;

export const PRODUCTS: Product[] = [
  {
    id: 'rg-001',
    slug: 'spider-wide-leg-pants',
    name: 'Spider Wide-Leg Sweatpants',
    category: 'Wide-Leg Pants',
    release: 'Drop 1',
    priceOMR: 6.15,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    summary: 'Relaxed wide-leg silhouette with graphic thigh emblem and drawcord waist.',
    description:
      'Cut for full-volume street drape with deep side pockets, elongated leg fall, and signature Drop 1 graphic placement.',
    fit: 'Oversized wide-leg baggy fit.',
    colorway: 'Void Black',
    isNewArrival: true,
    isFeatured: true,
    images: [
      '/assets/drop1/page-7.jpg',
      '/assets/drop1/page-5.jpg',
      '/assets/drop1/page-6.jpg',
      '/assets/drop1/page-3.jpg',
    ],
  },
  {
    id: 'rg-002',
    slug: 'gothic-flame-zip-hoodie',
    name: 'Gothic Flame Zip-Up Hoodie',
    category: 'Hoodies & Jackets',
    release: 'Drop 1',
    priceOMR: 6.86,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    summary: 'Full-zip dark hoodie featuring gothic back print and twin sleeve flames.',
    description:
      'Anchored by bold gothic typography across the back, contrast flame graphics running down both sleeves, and a deep structured hood.',
    fit: 'Boxy dropped-shoulder zip silhouette.',
    colorway: 'Black / Bone',
    isNewArrival: true,
    isFeatured: true,
    images: [
      '/assets/drop1/page-14.jpg',
      '/assets/drop1/page-15.jpg',
      '/assets/drop1/page-13.jpg',
      '/assets/drop1/page-10.jpg',
    ],
  },
  {
    id: 'rg-003',
    slug: 'dark-wing-layered-tee',
    name: 'Dark Wing Layered Tee',
    category: 'Oversized T-Shirts',
    release: 'Drop 1',
    priceOMR: 5.47,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    summary: 'Double-layered long-sleeve silhouette with sharp tribal chest graphic.',
    description:
      'Combines an oversized short-sleeve outer layer with contrast white sleeves and high-contrast chest artwork.',
    fit: 'Relaxed oversized layered fit.',
    colorway: 'Charcoal / White',
    isNewArrival: true,
    isFeatured: true,
    images: [
      '/assets/drop1/page-24.jpg',
      '/assets/drop1/page-21.jpg',
    ],
  },
  {
    id: 'rg-004',
    slug: 'king-93-oversized-tee',
    name: '93 King Oversized Tee',
    category: 'Oversized T-Shirts',
    release: 'Drop 1',
    priceOMR: 4.65,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    summary: 'Oversized street jersey tee with bold 93 emblem and sleeve crests.',
    description:
      'Defined by oversized athletic proportions, bold Gothic numerals across the chest, and contrast shoulder and sleeve markings.',
    fit: 'Wide oversized street fit.',
    colorway: 'Bone White / Cobalt',
    isNewArrival: true,
    isFeatured: true,
    images: [
      '/assets/drop1/page-19.jpg',
      '/assets/drop1/page-18.jpg',
    ],
  },
  {
    id: 'rg-005',
    slug: 'six-stars-rally-jacket',
    name: 'Six Stars Rally Track Jacket',
    category: 'Hoodies & Jackets',
    release: 'Drop 1',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    summary: 'High-contrast paneled track jacket with metallic silver blocks and bungee hem.',
    description:
      'Built with sharp color-blocked panels, rally insignia across the chest and back, and adjustable hem toggles.',
    fit: 'Cropped boxy outer fit.',
    colorway: 'Black / Silver',
    isNewArrival: true,
    isFeatured: true,
    images: [
      '/assets/drop1/page-23.jpg',
      '/assets/drop1/page-26.jpg',
      '/assets/drop1/page-20.jpg',
    ],
  },
];
