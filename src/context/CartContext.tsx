import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { CartItem, Product, Size } from '../types';
import { FREE_SHIPPING_THRESHOLD_OMR, STANDARD_SHIPPING_OMR } from '../utils/format';

const STORAGE_KEY = 'rogue_oman_cart_v1';

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (product: Product, size: Size, quantity?: number) => void;
  removeFromCart: (productId: string, size: Size) => void;
  updateQuantity: (productId: string, size: Size, quantity: number) => void;
  clearCart: () => void;
  itemCount: number;
  subtotalOMR: number;
  shippingOMR: number;
  totalOMR: number;
  lastAddedNote: string | null;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(loadInitialCart);
  const [isOpen, setIsOpen] = useState(false);
  const [lastAddedNote, setLastAddedNote] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota issues
    }
  }, [items]);

  const addToCart = (product: Product, size: Size, quantity = 1) => {
    setItems((prev) => {
      const idx = prev.findIndex(
        (item) => item.productId === product.id && item.size === size
      );
      if (idx >= 0) {
        const updated = [...prev];
        updated[idx] = {
          ...updated[idx],
          quantity: updated[idx].quantity + quantity,
        };
        return updated;
      }
      return [
        ...prev,
        {
          productId: product.id,
          slug: product.slug,
          name: product.name,
          category: product.category,
          priceOMR: product.priceOMR,
          size,
          quantity,
          image: product.images[0],
          colorway: product.colorway,
        },
      ];
    });
    setLastAddedNote(`${product.name} (${size}) added to bag`);
    setIsOpen(true);
  };

  const removeFromCart = (productId: string, size: Size) => {
    setItems((prev) =>
      prev.filter((item) => !(item.productId === productId && item.size === size))
    );
  };

  const updateQuantity = (productId: string, size: Size, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, size);
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.productId === productId && item.size === size
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const { itemCount, subtotalOMR, shippingOMR, totalOMR } = useMemo(() => {
    const count = items.reduce((acc, item) => acc + item.quantity, 0);
    const sub = items.reduce((acc, item) => acc + item.priceOMR * item.quantity, 0);
    const ship =
      sub === 0 || sub >= FREE_SHIPPING_THRESHOLD_OMR ? 0 : STANDARD_SHIPPING_OMR;
    return {
      itemCount: count,
      subtotalOMR: sub,
      shippingOMR: ship,
      totalOMR: sub + ship,
    };
  }, [items]);

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false),
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        itemCount,
        subtotalOMR,
        shippingOMR,
        totalOMR,
        lastAddedNote,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}
