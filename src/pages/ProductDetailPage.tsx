import React, { useEffect, useState } from 'react';
import { ArrowLeft, Check, Minus, Plus, Ruler, X } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { RouteView, Size } from '../types';
import { formatOMR } from '../utils/format';
import { useCart } from '../context/CartContext';
import { ProductCard } from '../components/ProductCard';
import { MagneticButton } from '../components/MagneticButton';
import { ResilientImage } from '../components/ResilientImage';

interface ProductDetailPageProps {
  slug: string;
  onNavigate: (route: RouteView) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  slug,
  onNavigate,
}) => {
  const product = PRODUCTS.find((p) => p.slug === slug) ?? PRODUCTS[0];
  const { addToCart } = useCart();

  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<Size>(
    product.sizes.includes('L') ? 'L' : product.sizes[0]
  );
  const [quantity, setQuantity] = useState(1);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setSelectedImageIdx(0);
    setSelectedSize(product.sizes.includes('L') ? 'L' : product.sizes[0]);
    setQuantity(1);
    setJustAdded(false);
  }, [product.id, product.sizes]);

  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.isFeatured)
  ).slice(0, 3);

  const handleAdd = () => {
    addToCart(product, selectedSize, quantity);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <div className="bg-[#080808] text-[#EAE8E2] min-h-screen">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-8 lg:py-14">
        {/* Back Breadcrumb */}
        <div className="mb-8 flex items-center justify-between">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'shop', initialCategory: 'All' })}
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.12em] text-[#A7A7A7] hover:text-[#EAE8E2] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Catalogue</span>
          </button>

          <span className="font-mono text-xs text-[#666666] hidden sm:inline">
            {product.capsule}
          </span>
        </div>

        {/* Contiguous Purchase Module: Sticky Gallery Left + Sticky Purchase Module Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Product Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="aspect-[3/4] w-full bg-[#151515] border border-[#EAE8E2]/10 overflow-hidden">
              <ResilientImage
                src={product.images[selectedImageIdx] ?? product.images[0]}
                alt={`${product.name} view ${selectedImageIdx + 1}`}
                loading="eager"
                fallbackLabel={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={`${img}-${idx}`}
                    type="button"
                    onClick={() => setSelectedImageIdx(idx)}
                    aria-label={`View gallery image ${idx + 1}`}
                    className={`aspect-[3/4] overflow-hidden bg-[#151515] border transition-colors cursor-pointer ${
                      selectedImageIdx === idx
                        ? 'border-[#EAE8E2]'
                        : 'border-[#EAE8E2]/10 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <ResilientImage
                      src={img}
                      alt={`${product.name} thumbnail ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Sticky Purchase Details */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-7">
            <div className="border-b border-[#EAE8E2]/10 pb-6">
              <div className="flex items-center gap-2 text-xs font-mono text-[#A7A7A7] uppercase tracking-[0.1em]">
                <span>{product.category}</span>
                <span aria-hidden="true">·</span>
                <span>{product.colorway}</span>
              </div>

              <h1 className="mt-3 font-display text-4xl sm:text-5xl font-extrabold tracking-[0.03em] text-[#EAE8E2] leading-[0.95]">
                {product.name}
              </h1>

              <p className="mt-4 font-mono text-2xl font-medium tabular-nums text-[#EAE8E2]">
                {formatOMR(product.priceOMR)}
              </p>

              <p className="mt-4 text-sm text-[#A7A7A7] leading-relaxed">
                {product.summary}
              </p>
            </div>

            {/* Size Selector */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-[0.12em] text-[#A7A7A7]">
                  Select Size — <span className="text-[#EAE8E2]">{selectedSize}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="inline-flex items-center gap-1.5 text-xs text-[#A7A7A7] hover:text-[#EAE8E2] underline underline-offset-4 cursor-pointer"
                >
                  <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Size Guide</span>
                </button>
              </div>

              <div className="grid grid-cols-5 gap-2">
                {(['S', 'M', 'L', 'XL', 'XXL'] as Size[]).map((size) => {
                  const available = product.sizes.includes(size);
                  const isOneSizeOnly =
                    product.sizes.length === 1 && product.sizes[0] === 'One Size';

                  if (isOneSizeOnly && size !== 'S') return null;

                  const targetSize: Size = isOneSizeOnly ? 'One Size' : size;
                  const active = selectedSize === targetSize;

                  return (
                    <button
                      key={targetSize}
                      type="button"
                      disabled={!available && !isOneSizeOnly}
                      aria-pressed={active}
                      onClick={() => setSelectedSize(targetSize)}
                      className={`min-h-[44px] px-3 py-2 font-mono text-xs uppercase tracking-[0.08em] border transition-colors cursor-pointer ${
                        isOneSizeOnly ? 'col-span-5' : ''
                      } ${
                        active
                          ? 'bg-[#EAE8E2] text-[#080808] border-[#EAE8E2] font-semibold'
                          : available || isOneSizeOnly
                          ? 'bg-[#151515] text-[#EAE8E2] border-[#EAE8E2]/15 hover:border-[#EAE8E2]/40'
                          : 'bg-[#080808] text-[#666666] border-[#EAE8E2]/5 opacity-40 cursor-not-allowed'
                      }`}
                    >
                      {targetSize}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="flex items-stretch gap-3">
              <div className="inline-flex items-center border border-[#EAE8E2]/20 bg-[#151515]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-11 h-12 flex items-center justify-center text-[#A7A7A7] hover:text-[#EAE8E2] cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center font-mono text-sm tabular-nums text-[#EAE8E2]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-11 h-12 flex items-center justify-center text-[#A7A7A7] hover:text-[#EAE8E2] cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <MagneticButton
                type="button"
                onClick={handleAdd}
                className="flex-1 min-h-[48px] px-6 py-3 bg-[#EAE8E2] hover:bg-[#A7A7A7] text-[#080808] text-xs font-bold tracking-[0.14em] uppercase flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Added to Bag</span>
                  </>
                ) : (
                  <span>Add to Bag — {formatOMR(product.priceOMR * quantity)}</span>
                )}
              </MagneticButton>
            </div>

            {/* Garment Details & Material Breakdown */}
            <div className="pt-4 border-t border-[#EAE8E2]/10 divide-y divide-[#EAE8E2]/10 text-sm">
              <div className="py-4 space-y-1.5">
                <h2 className="text-xs font-mono uppercase tracking-[0.14em] text-[#666666]">
                  Description
                </h2>
                <p className="text-[#A7A7A7] leading-relaxed">
                  {product.description}
                </p>
              </div>

              <div className="py-4 space-y-1.5">
                <h2 className="text-xs font-mono uppercase tracking-[0.14em] text-[#666666]">
                  Material & Construction
                </h2>
                <p className="text-[#EAE8E2]">{product.material}</p>
              </div>

              <div className="py-4 space-y-1.5">
                <h2 className="text-xs font-mono uppercase tracking-[0.14em] text-[#666666]">
                  Fit & Care
                </h2>
                <p className="text-[#A7A7A7]">{product.fit}</p>
                <p className="text-xs text-[#666666] pt-1">{product.care}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-24 pt-14 border-t border-[#EAE8E2]/10">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="font-mono text-xs tracking-[0.18em] text-[#666666] uppercase">
                Complete the Silhouette
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[0.04em] text-[#EAE8E2]">
                RELATED PIECES
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {relatedProducts.map((rel) => (
              <ProductCard
                key={rel.id}
                product={rel}
                onSelectProduct={(s) => onNavigate({ page: 'product', slug: s })}
              />
            ))}
          </div>
        </section>
      </div>

      {/* Size Guide Modal */}
      {sizeGuideOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="RØGUE Size Guide"
        >
          <div className="w-full max-w-lg bg-[#151515] border border-[#EAE8E2]/20 p-6 sm:p-8 text-[#EAE8E2]">
            <div className="flex items-center justify-between pb-4 border-b border-[#EAE8E2]/10">
              <h2 className="font-display text-2xl font-bold tracking-[0.06em]">
                GARMENT MEASUREMENTS (CM)
              </h2>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(false)}
                aria-label="Close size guide"
                className="w-9 h-9 flex items-center justify-center border border-[#EAE8E2]/15 hover:bg-[#1E1E1E] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="mt-4 text-xs text-[#A7A7A7] leading-relaxed">
              RØGUE silhouettes are cut intentionally oversized. Select your true size for
              an editorial boxy drape, or size down for a closer fit.
            </p>

            <div className="mt-5 overflow-x-auto">
              <table className="w-full text-left font-mono text-xs tabular-nums">
                <thead>
                  <tr className="border-b border-[#EAE8E2]/15 text-[#666666] uppercase">
                    <th className="py-2.5 pr-4">Size</th>
                    <th className="py-2.5 px-3">Chest</th>
                    <th className="py-2.5 px-3">Length</th>
                    <th className="py-2.5 pl-3">Waist (Bottoms)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE8E2]/10 text-[#EAE8E2]">
                  <tr><td className="py-2.5 pr-4">S</td><td className="px-3">120</td><td className="px-3">70</td><td className="pl-3">76</td></tr>
                  <tr><td className="py-2.5 pr-4">M</td><td className="px-3">126</td><td className="px-3">72</td><td className="pl-3">81</td></tr>
                  <tr><td className="py-2.5 pr-4">L</td><td className="px-3">132</td><td className="px-3">74</td><td className="pl-3">86</td></tr>
                  <tr><td className="py-2.5 pr-4">XL</td><td className="px-3">138</td><td className="px-3">76</td><td className="pl-3">91</td></tr>
                  <tr><td className="py-2.5 pr-4">XXL</td><td className="px-3">144</td><td className="px-3">78</td><td className="pl-3">96</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
