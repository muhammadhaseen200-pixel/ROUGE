import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/products';
import { Category } from '../types';
import { ProductCard } from '../components/ProductCard';

interface ShopPageProps {
  initialCategory?: Category | 'All';
  onlyNewArrivals?: boolean;
  initialCapsule?: string;
  onSelectProduct: (slug: string) => void;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc';

export const ShopPage: React.FC<ShopPageProps> = ({
  initialCategory = 'All',
  onlyNewArrivals = false,
  initialCapsule = 'All',
  onSelectProduct,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>(
    initialCategory
  );
  const [newArrivalsOnly, setNewArrivalsOnly] = useState<boolean>(onlyNewArrivals);
  const [selectedCapsule, setSelectedCapsule] = useState<string>(initialCapsule);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((product) => {
      if (selectedCategory !== 'All' && product.category !== selectedCategory) {
        return false;
      }
      if (newArrivalsOnly && !product.isNewArrival) {
        return false;
      }
      if (selectedCapsule !== 'All' && product.capsule !== selectedCapsule) {
        return false;
      }
      if (query) {
        const haystack = `${product.name} ${product.category} ${product.colorway} ${product.summary} ${product.material}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.priceOMR - b.priceOMR);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.priceOMR - a.priceOMR);
    }
    return list;
  }, [selectedCategory, newArrivalsOnly, selectedCapsule, searchQuery, sortBy]);

  const resetFilters = () => {
    setSelectedCategory('All');
    setNewArrivalsOnly(false);
    setSelectedCapsule('All');
    setSearchQuery('');
    setSortBy('featured');
  };

  return (
    <div className="bg-[#080808] text-[#EAE8E2] min-h-screen">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-12 lg:py-16">
        {/* Page Header */}
        <div className="pb-10 border-b border-[#EAE8E2]/10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-[#666666] uppercase">
              {newArrivalsOnly ? 'Latest Release' : 'Full Catalogue'}
            </p>
            <h1 className="mt-2 font-display text-5xl sm:text-6xl font-extrabold tracking-[0.04em] text-[#EAE8E2]">
              {newArrivalsOnly ? 'NEW ARRIVALS' : 'ARCHIVE & DROPS'}
            </h1>
          </div>

          <p className="font-mono text-xs text-[#A7A7A7] tabular-nums">
            Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'piece' : 'pieces'}
          </p>
        </div>

        {/* Filter & Control Toolbar */}
        <div className="py-6 border-b border-[#EAE8E2]/10 flex flex-col gap-5">
          {/* Category Segmented Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Product categories">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[40px] px-4 py-2 text-xs font-medium tracking-[0.08em] uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                    active
                      ? 'bg-[#EAE8E2] text-[#080808] border-[#EAE8E2]'
                      : 'bg-[#151515] text-[#A7A7A7] border-[#EAE8E2]/10 hover:text-[#EAE8E2] hover:border-[#EAE8E2]/25'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Secondary Filter Controls: New Arrivals, Capsule, Search, Sort */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                aria-pressed={newArrivalsOnly}
                onClick={() => setNewArrivalsOnly((prev) => !prev)}
                className={`min-h-[40px] px-4 py-2 text-xs font-mono tracking-[0.08em] uppercase border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  newArrivalsOnly
                    ? 'bg-[#EAE8E2] text-[#080808] border-[#EAE8E2]'
                    : 'bg-[#080808] text-[#A7A7A7] border-[#EAE8E2]/15 hover:text-[#EAE8E2]'
                }`}
              >
                New Arrivals Only
              </button>

              <select
                aria-label="Filter by capsule drop"
                value={selectedCapsule}
                onChange={(e) => setSelectedCapsule(e.target.value)}
                className="min-h-[40px] px-3.5 py-2 bg-[#151515] border border-[#EAE8E2]/15 text-xs text-[#EAE8E2] focus:outline-none focus:border-[#EAE8E2]"
              >
                <option value="All">All Capsules</option>
                <option value="Drop 01 · Al Hajar Concrete">Drop 01 · Al Hajar Concrete</option>
                <option value="Drop 02 · Nocturne Utility">Drop 02 · Nocturne Utility</option>
              </select>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              {/* Search Box */}
              <div className="relative flex-1 sm:w-64">
                <Search
                  className="w-4 h-4 text-[#666666] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search silhouettes, fabric..."
                  aria-label="Search products"
                  className="w-full min-h-[40px] pl-10 pr-8 py-2 bg-[#151515] border border-[#EAE8E2]/15 text-xs text-[#EAE8E2] placeholder:text-[#666666] focus:outline-none focus:border-[#EAE8E2]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#666666] hover:text-[#EAE8E2] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Sort Control */}
              <select
                aria-label="Sort products"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="min-h-[40px] px-3.5 py-2 bg-[#151515] border border-[#EAE8E2]/15 text-xs text-[#EAE8E2] focus:outline-none focus:border-[#EAE8E2]"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High (OMR)</option>
                <option value="price-desc">Price: High to Low (OMR)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid or Empty State */}
        {filteredProducts.length === 0 ? (
          <div className="py-24 text-center border-b border-[#EAE8E2]/10">
            <p className="font-display text-3xl text-[#EAE8E2] tracking-[0.04em]">
              NO PIECES MATCH THIS FILTER
            </p>
            <p className="mt-2 text-sm text-[#A7A7A7]">
              Adjust your category, capsule, or search query to view the full archive.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 px-6 py-3 bg-[#EAE8E2] text-[#080808] text-xs font-bold tracking-[0.12em] uppercase hover:bg-[#A7A7A7] transition-colors cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelectProduct={onSelectProduct}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
