import React, { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { RouteView } from '../types';
import { useCart } from '../context/CartContext';

interface NavbarProps {
  currentRoute: RouteView;
  onNavigate: (route: RouteView) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, onNavigate }) => {
  const { itemCount, openCart } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { label: string; isActive: boolean; route: RouteView }[] = [
    {
      label: 'Home',
      isActive: currentRoute.page === 'home',
      route: { page: 'home' },
    },
    {
      label: 'Shop',
      isActive: currentRoute.page === 'shop' && !currentRoute.onlyNewArrivals,
      route: { page: 'shop', initialCategory: 'All', onlyNewArrivals: false },
    },
    {
      label: 'New Arrivals',
      isActive: currentRoute.page === 'shop' && Boolean(currentRoute.onlyNewArrivals),
      route: { page: 'shop', initialCategory: 'All', onlyNewArrivals: true },
    },
    {
      label: 'Collections',
      isActive: currentRoute.page === 'collections',
      route: { page: 'collections' },
    },
    {
      label: 'About',
      isActive: currentRoute.page === 'about',
      route: { page: 'about' },
    },
    {
      label: 'Contact',
      isActive: currentRoute.page === 'contact',
      route: { page: 'contact' },
    },
  ];

  const handleLinkClick = (route: RouteView) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <>
      <header className="sticky top-0 z-50 h-16 w-full bg-[#080808]/90 backdrop-blur-md border-b border-[#EAE8E2]/10">
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-8 px-4 sm:px-8 lg:px-12">
          {/* Zone 1: Single-element Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleLinkClick({ page: 'home' })}
            className="font-display text-2xl sm:text-[26px] font-extrabold tracking-[0.12em] text-[#EAE8E2] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EAE8E2] cursor-pointer"
            aria-label="RØGUE Home"
          >
            RØGUE
          </button>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-6 lg:gap-8 text-[13px] font-medium tracking-[0.06em]"
          >
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleLinkClick(item.route)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EAE8E2] ${
                  item.isActive
                    ? 'text-[#EAE8E2]'
                    : 'text-[#A7A7A7] hover:text-[#EAE8E2]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-px bg-[#EAE8E2] transition-transform duration-200 origin-left ${
                    item.isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            ))}
          </nav>

          {/* Zone 3: Single primary action (Shopping Bag) + Mobile Drawer Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={openCart}
              aria-label={`Open shopping bag, ${itemCount} items`}
              className="inline-flex items-center gap-2.5 min-h-[40px] px-4 py-2 bg-[#151515] hover:bg-[#1E1E1E] border border-[#EAE8E2]/15 text-[#EAE8E2] text-xs font-medium tracking-[0.08em] uppercase transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EAE8E2]"
            >
              <ShoppingBag className="w-4 h-4 text-[#EAE8E2]" aria-hidden="true" />
              <span>Bag</span>
              <span className="font-mono tabular-nums text-[#A7A7A7]">
                ({itemCount})
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#EAE8E2] border border-[#EAE8E2]/15 bg-[#151515] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EAE8E2]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-16 bottom-0 z-40 bg-[#080808] border-t border-[#EAE8E2]/10 md:hidden overflow-y-auto"
          >
            <nav aria-label="Mobile" className="flex flex-col px-6 py-8">
              {navItems.map((item, idx) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleLinkClick(item.route)}
                  className="flex items-baseline justify-between py-4 border-b border-[#EAE8E2]/10 text-left cursor-pointer"
                >
                  <span className="font-display text-4xl font-bold tracking-[0.04em] text-[#EAE8E2]">
                    {item.label}
                  </span>
                  <span className="font-mono text-xs text-[#666666] tabular-nums">
                    0{idx + 1}
                  </span>
                </button>
              ))}
              <div className="mt-8 pt-4 text-xs text-[#666666] space-y-1">
                <p className="text-[#A7A7A7] uppercase tracking-[0.14em]">
                  RØGUE Studio
                </p>
                <p>Al Qurum, Muscat — Sultanate of Oman</p>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
