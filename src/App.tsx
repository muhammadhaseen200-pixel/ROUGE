import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { CartProvider } from './context/CartContext';
import { RouteView } from './types';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { CollectionsPage } from './pages/CollectionsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { CheckoutPage } from './pages/CheckoutPage';

function routeToHash(route: RouteView): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'shop':
      if (route.onlyNewArrivals) return '#/new-arrivals';
      return '#/shop';
    case 'collections':
      return '#/collections';
    case 'about':
      return '#/about';
    case 'contact':
      return '#/contact';
    case 'checkout':
      return '#/checkout';
    case 'product':
      return `#/product/${route.slug}`;
  }
}

function hashToRoute(hash: string): RouteView {
  const clean = hash.replace(/^#/, '') || '/';
  if (clean === '/' || clean === '') return { page: 'home' };
  if (clean === '/shop') return { page: 'shop', initialCategory: 'All' };
  if (clean === '/new-arrivals')
    return { page: 'shop', initialCategory: 'All', onlyNewArrivals: true };
  if (clean === '/collections') return { page: 'collections' };
  if (clean === '/about') return { page: 'about' };
  if (clean === '/contact') return { page: 'contact' };
  if (clean === '/checkout') return { page: 'checkout' };
  if (clean.startsWith('/product/')) {
    const slug = clean.replace('/product/', '').trim();
    if (slug) return { page: 'product', slug };
  }
  return { page: 'home' };
}

function getRouteKey(route: RouteView): string {
  if (route.page === 'shop') {
    return `shop-${route.initialCategory ?? 'All'}-${Boolean(route.onlyNewArrivals)}-${route.initialCapsule ?? 'All'}`;
  }
  if (route.page === 'product') {
    return `product-${route.slug}`;
  }
  return route.page;
}

export default function App() {
  const [route, setRoute] = useState<RouteView>(() =>
    typeof window !== 'undefined' ? hashToRoute(window.location.hash) : { page: 'home' }
  );

  const navigate = useCallback((nextRoute: RouteView) => {
    setRoute(nextRoute);
    const targetHash = routeToHash(nextRoute);
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(hashToRoute(window.location.hash));
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const routeKey = getRouteKey(route);

  return (
    <MotionConfig reducedMotion="user">
      <CartProvider>
        <div className="min-h-screen flex flex-col bg-[#080808] text-[#EAE8E2]">
          <Preloader />
          <div className="film-grain" aria-hidden="true" />

          <Navbar currentRoute={route} onNavigate={navigate} />

          <CartDrawer
            onCheckout={() => navigate({ page: 'checkout' })}
            onBrowseShop={() => navigate({ page: 'shop', initialCategory: 'All' })}
          />

          <div className="flex-1">
            <AnimatePresence mode="wait">
              <motion.main
                key={routeKey}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              >
                {route.page === 'home' && <HomePage onNavigate={navigate} />}
                {route.page === 'shop' && (
                  <ShopPage
                    key={routeKey}
                    initialCategory={route.initialCategory}
                    onlyNewArrivals={route.onlyNewArrivals}
                    initialCapsule={route.initialCapsule}
                    onSelectProduct={(slug) => navigate({ page: 'product', slug })}
                  />
                )}
                {route.page === 'collections' && (
                  <CollectionsPage onNavigate={navigate} />
                )}
                {route.page === 'product' && (
                  <ProductDetailPage slug={route.slug} onNavigate={navigate} />
                )}
                {route.page === 'about' && <AboutPage onNavigate={navigate} />}
                {route.page === 'contact' && <ContactPage />}
                {route.page === 'checkout' && <CheckoutPage onNavigate={navigate} />}
              </motion.main>
            </AnimatePresence>
          </div>

          <Footer onNavigate={navigate} />
        </div>
      </CartProvider>
    </MotionConfig>
  );
}
