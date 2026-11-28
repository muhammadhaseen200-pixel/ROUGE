import React from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useCart } from '../context/CartContext';
import { formatOMR, FREE_SHIPPING_THRESHOLD_OMR } from '../utils/format';
import { ResilientImage } from './ResilientImage';

interface CartDrawerProps {
  onCheckout: () => void;
  onBrowseShop: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  onCheckout,
  onBrowseShop,
}) => {
  const {
    items,
    isOpen,
    closeCart,
    removeFromCart,
    updateQuantity,
    subtotalOMR,
    shippingOMR,
    totalOMR,
    itemCount,
  } = useCart();

  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD_OMR - subtotalOMR
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping Bag">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/75 backdrop-blur-xs"
          />

          {/* Slide-over Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#080808] border-l border-[#EAE8E2]/15 text-[#EAE8E2]"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#EAE8E2]/10">
              <div className="flex items-baseline gap-2.5">
                <h2 className="font-display text-2xl font-bold tracking-[0.06em] uppercase">
                  Your Bag
                </h2>
                <span className="font-mono text-xs text-[#A7A7A7] tabular-nums">
                  {itemCount} {itemCount === 1 ? 'item' : 'items'}
                </span>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close shopping bag"
                className="inline-flex items-center justify-center w-10 h-10 border border-[#EAE8E2]/15 bg-[#151515] hover:bg-[#1E1E1E] text-[#EAE8E2] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EAE8E2]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Free Oman Shipping Meter */}
            {items.length > 0 && (
              <div className="px-6 py-3 bg-[#151515] border-b border-[#EAE8E2]/10">
                <p className="text-xs text-[#A7A7A7]">
                  {remainingForFreeShipping === 0
                    ? 'Complimentary Oman express courier unlocked.'
                    : `Add ${formatOMR(remainingForFreeShipping)} more for complimentary Oman courier.`}
                </p>
                <div className="mt-2 h-1 w-full bg-[#262626] overflow-hidden">
                  <div
                    className="h-full bg-[#EAE8E2] transition-all duration-300"
                    style={{
                      width: `${Math.min(
                        100,
                        (subtotalOMR / FREE_SHIPPING_THRESHOLD_OMR) * 100
                      )}%`,
                    }}
                  />
                </div>
              </div>
            )}

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-16">
                  <ShoppingBag className="w-10 h-10 text-[#666666] mb-4" aria-hidden="true" />
                  <p className="font-display text-2xl tracking-[0.04em] text-[#EAE8E2]">
                    Your bag is empty
                  </p>
                  <p className="mt-2 text-sm text-[#A7A7A7] max-w-[28ch]">
                    Explore Drop 01 and Drop 02 silhouettes cut in heavyweight fabric.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      closeCart();
                      onBrowseShop();
                    }}
                    className="mt-6 px-6 py-3 bg-[#EAE8E2] text-[#080808] text-xs font-semibold tracking-[0.1em] uppercase hover:bg-[#A7A7A7] transition-colors cursor-pointer"
                  >
                    Explore Catalogue
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-[#EAE8E2]/10">
                  {items.map((item) => (
                    <li
                      key={`${item.productId}-${item.size}`}
                      className="py-5 first:pt-0 flex gap-4"
                    >
                      <div className="w-20 aspect-[3/4] shrink-0 bg-[#151515] border border-[#EAE8E2]/10 overflow-hidden">
                        <ResilientImage
                          src={item.image}
                          alt={item.name}
                          fallbackLabel={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex flex-1 flex-col justify-between min-w-0">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-sm font-semibold text-[#EAE8E2] truncate">
                              {item.name}
                            </h3>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.productId, item.size)}
                              aria-label={`Remove ${item.name} size ${item.size}`}
                              className="text-[#666666] hover:text-[#EAE8E2] p-1 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="mt-1 text-xs text-[#A7A7A7]">
                            {item.colorway} · Size {item.size}
                          </p>
                        </div>

                        <div className="mt-4 flex items-center justify-between">
                          <div className="inline-flex items-center border border-[#EAE8E2]/15 bg-[#151515]">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(
                                  item.productId,
                                  item.size,
                                  item.quantity - 1
                                )
                              }
                              aria-label="Decrease quantity"
                              className="w-8 h-8 flex items-center justify-center text-[#A7A7A7] hover:text-[#EAE8E2] cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-8 text-center font-mono text-xs tabular-nums text-[#EAE8E2]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(
                                  item.productId,
                                  item.size,
                                  item.quantity + 1
                                )
                              }
                              aria-label="Increase quantity"
                              className="w-8 h-8 flex items-center justify-center text-[#A7A7A7] hover:text-[#EAE8E2] cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <span className="font-mono text-sm tabular-nums text-[#EAE8E2]">
                            {formatOMR(item.priceOMR * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer Totals & Checkout CTA */}
            {items.length > 0 && (
              <div className="border-t border-[#EAE8E2]/10 bg-[#151515] px-6 py-6 space-y-4">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-[#A7A7A7]">
                    <span>Subtotal</span>
                    <span className="font-mono tabular-nums text-[#EAE8E2]">
                      {formatOMR(subtotalOMR)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#A7A7A7]">
                    <span>Oman Delivery</span>
                    <span className="font-mono tabular-nums text-[#EAE8E2]">
                      {shippingOMR === 0 ? 'Complimentary' : formatOMR(shippingOMR)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-3 border-t border-[#EAE8E2]/10 text-base font-semibold text-[#EAE8E2]">
                    <span>Total</span>
                    <span className="font-mono tabular-nums">
                      {formatOMR(totalOMR)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    closeCart();
                    onCheckout();
                  }}
                  className="w-full py-3.5 px-6 bg-[#EAE8E2] hover:bg-[#A7A7A7] text-[#080808] text-xs font-bold tracking-[0.14em] uppercase transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EAE8E2]"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
