import React, { useState } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import { Product, Size } from '../types';
import { formatOMR } from '../utils/format';
import { useCart } from '../context/CartContext';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: Product;
  onSelectProduct: (slug: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelectProduct,
}) => {
  const { addToCart } = useCart();
  const [hovered, setHovered] = useState(false);

  const defaultQuickSize: Size = product.sizes.includes('L')
    ? 'L'
    : product.sizes[0];

  const primaryImage = product.images[0];
  const secondaryImage = product.images[1] ?? product.images[0];

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group flex flex-col bg-[#080808] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5"
    >
      {/* Image Frame: 3:4 uniform aspect ratio across all cards */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#151515] border border-[#EAE8E2]/10">
        <button
          type="button"
          onClick={() => onSelectProduct(product.slug)}
          aria-label={`View ${product.name}`}
          className="block w-full h-full cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EAE8E2]"
        >
          <ResilientImage
            src={primaryImage}
            alt={product.name}
            fallbackLabel={product.name}
            className={`w-full h-full object-cover transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              hovered && secondaryImage !== primaryImage
                ? 'opacity-0 scale-[1.03]'
                : 'opacity-100 group-hover:scale-[1.03]'
            }`}
          />
          {secondaryImage !== primaryImage && (
            <ResilientImage
              src={secondaryImage}
              alt={`${product.name} alternate view`}
              fallbackLabel={product.name}
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                hovered ? 'opacity-100 scale-[1.03]' : 'opacity-0 scale-100'
              }`}
            />
          )}
        </button>

        {/* Quiet single unboxed status label if applicable */}
        {product.stockNote && (
          <span className="pointer-events-none absolute top-3 left-3 bg-[#080808]/80 backdrop-blur-xs px-2.5 py-1 text-[11px] font-mono uppercase tracking-[0.12em] text-[#EAE8E2] border border-[#EAE8E2]/15">
            {product.stockNote}
          </span>
        )}

        {/* Quick Add Overlay Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            addToCart(product, defaultQuickSize, 1);
          }}
          aria-label={`Add ${product.name} size ${defaultQuickSize} to bag`}
          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 bg-[#080808]/90 hover:bg-[#EAE8E2] text-[#EAE8E2] hover:text-[#080808] border border-[#EAE8E2]/25 text-xs font-medium tracking-[0.08em] uppercase transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EAE8E2]"
        >
          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
          <span className="whitespace-nowrap">Add ({defaultQuickSize})</span>
        </button>
      </div>

      {/* Product Info — Identical field order across all cards */}
      <div className="pt-4 flex flex-col flex-1 justify-between gap-2">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-[#A7A7A7]">
            <span className="uppercase tracking-[0.08em] truncate">
              {product.category}
            </span>
            <span className="font-mono tabular-nums text-[#EAE8E2] shrink-0">
              {formatOMR(product.priceOMR)}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onSelectProduct(product.slug)}
            className="mt-1.5 w-full text-left flex items-start justify-between gap-2 cursor-pointer group/title"
          >
            <h3 className="font-sans text-[15px] font-semibold text-[#EAE8E2] group-hover/title:text-[#A7A7A7] transition-colors leading-snug">
              {product.name}
            </h3>
            <ArrowUpRight
              className="w-4 h-4 text-[#666666] group-hover/title:text-[#EAE8E2] transition-colors shrink-0 mt-0.5"
              aria-hidden="true"
            />
          </button>

          <p className="mt-1 text-xs text-[#A7A7A7] line-clamp-2 leading-relaxed">
            {product.summary}
          </p>
        </div>

        <div className="pt-2 border-t border-[#EAE8E2]/10 flex items-center justify-between text-[11px] font-mono text-[#666666]">
          <span>{product.colorway}</span>
          <span>{product.sizes.join(' · ')}</span>
        </div>
      </div>
    </article>
  );
};
