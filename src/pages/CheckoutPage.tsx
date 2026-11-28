import React, { useState } from 'react';
import { ArrowLeft, Check, Info } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { OrderReceipt, RouteView } from '../types';
import { formatOMR } from '../utils/format';
import { ResilientImage } from '../components/ResilientImage';

interface CheckoutPageProps {
  onNavigate: (route: RouteView) => void;
}

const OMAN_GOVERNORATES = [
  'Muscat',
  'Dhofar (Salalah)',
  'Al Batinah North (Sohar)',
  'Al Batinah South',
  'Ad Dakhiliyah (Nizwa)',
  'Ash Sharqiyah North',
  'Ash Sharqiyah South (Sur)',
  'Al Buraimi',
];

export const CheckoutPage: React.FC<CheckoutPageProps> = ({ onNavigate }) => {
  const { items, subtotalOMR, shippingOMR, totalOMR, clearCart } = useCart();

  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [governorate, setGovernorate] = useState('Muscat');
  const [address, setAddress] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState<
    'Muscat Same-Day Courier' | 'Oman Standard Dispatch'
  >('Muscat Same-Day Courier');

  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    const generatedOrderNumber = `RG-${Math.floor(1000 + Math.random() * 9000)}`;
    const newReceipt: OrderReceipt = {
      orderNumber: generatedOrderNumber,
      createdAt: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      customerName,
      email,
      phone,
      governorate,
      address,
      deliveryMethod,
      items: [...items],
      subtotalOMR,
      shippingOMR,
      totalOMR,
    };

    setReceipt(newReceipt);
    clearCart();
  };

  if (receipt) {
    return (
      <div className="bg-[#080808] text-[#EAE8E2] min-h-screen py-16 lg:py-24 px-4 sm:px-8">
        <div className="mx-auto max-w-2xl bg-[#151515] border border-[#EAE8E2]/20 p-6 sm:p-10 space-y-8">
          <div className="flex items-start justify-between gap-4 border-b border-[#EAE8E2]/10 pb-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-[#A7A7A7]">
                <Check className="w-4 h-4 text-[#EAE8E2]" aria-hidden="true" />
                <span>Order Reserved</span>
              </div>
              <h1 className="mt-2 font-display text-4xl sm:text-5xl font-extrabold tracking-[0.04em]">
                ORDER #{receipt.orderNumber} CONFIRMED
              </h1>
              <p className="mt-1 text-xs font-mono text-[#666666]">
                Issued {receipt.createdAt} · {receipt.deliveryMethod}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm border-b border-[#EAE8E2]/10 pb-6">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.12em] text-[#666666]">
                Recipient
              </p>
              <p className="mt-1 text-[#EAE8E2] font-medium">{receipt.customerName}</p>
              <p className="text-[#A7A7A7]">{receipt.phone}</p>
              <p className="text-[#A7A7A7]">{receipt.email}</p>
            </div>
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.12em] text-[#666666]">
                Delivery Destination
              </p>
              <p className="mt-1 text-[#EAE8E2]">{receipt.governorate}, Oman</p>
              <p className="text-[#A7A7A7]">{receipt.address}</p>
            </div>
          </div>

          <div className="space-y-3 border-b border-[#EAE8E2]/10 pb-6">
            <p className="text-xs font-mono uppercase tracking-[0.12em] text-[#666666]">
              Reserved Pieces
            </p>
            <ul className="divide-y divide-[#EAE8E2]/10">
              {receipt.items.map((item) => (
                <li
                  key={`${item.productId}-${item.size}`}
                  className="py-3 flex items-center justify-between gap-4 text-sm"
                >
                  <div>
                    <span className="text-[#EAE8E2] font-medium">{item.name}</span>
                    <span className="text-[#A7A7A7] text-xs block">
                      Size {item.size} × {item.quantity}
                    </span>
                  </div>
                  <span className="font-mono tabular-nums text-[#EAE8E2]">
                    {formatOMR(item.priceOMR * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-[#A7A7A7]">
              <span>Subtotal</span>
              <span className="font-mono tabular-nums text-[#EAE8E2]">
                {formatOMR(receipt.subtotalOMR)}
              </span>
            </div>
            <div className="flex justify-between text-[#A7A7A7]">
              <span>Courier</span>
              <span className="font-mono tabular-nums text-[#EAE8E2]">
                {receipt.shippingOMR === 0
                  ? 'Complimentary'
                  : formatOMR(receipt.shippingOMR)}
              </span>
            </div>
            <div className="flex justify-between pt-3 border-t border-[#EAE8E2]/10 text-base font-semibold">
              <span>Amount Due on Delivery (OMR)</span>
              <span className="font-mono tabular-nums">
                {formatOMR(receipt.totalOMR)}
              </span>
            </div>
          </div>

          <div className="p-4 bg-[#080808] border border-[#EAE8E2]/10 text-xs text-[#A7A7A7] leading-relaxed">
            Preview Checkout Notice: No card or online payment gateway was charged.
            This receipt demonstrates the RØGUE Cash on Delivery & Studio Dispatch reservation flow.
          </div>

          <button
            type="button"
            onClick={() => onNavigate({ page: 'shop', initialCategory: 'All' })}
            className="w-full py-3.5 px-6 bg-[#EAE8E2] hover:bg-[#A7A7A7] text-[#080808] text-xs font-bold tracking-[0.14em] uppercase transition-colors cursor-pointer"
          >
            Continue Exploring Catalogue
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#080808] text-[#EAE8E2] min-h-screen">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-10 lg:py-16">
        <button
          type="button"
          onClick={() => onNavigate({ page: 'shop', initialCategory: 'All' })}
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.12em] text-[#A7A7A7] hover:text-[#EAE8E2] transition-colors cursor-pointer mb-8"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Return to Catalogue</span>
        </button>

        <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-[0.04em] pb-8 border-b border-[#EAE8E2]/10">
          DISPATCH CHECKOUT
        </h1>

        {items.length === 0 ? (
          <div className="py-20 text-center">
            <p className="font-display text-3xl text-[#EAE8E2]">
              YOUR BAG IS EMPTY
            </p>
            <p className="mt-2 text-sm text-[#A7A7A7]">
              Add pieces from the catalogue before proceeding to dispatch checkout.
            </p>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'shop', initialCategory: 'All' })}
              className="mt-6 px-6 py-3 bg-[#EAE8E2] text-[#080808] text-xs font-bold tracking-[0.12em] uppercase hover:bg-[#A7A7A7] transition-colors cursor-pointer"
            >
              Browse Shop
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left: Checkout Form */}
            <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-8">
              {/* Explicit Preview Notice separating UI from live payment processing */}
              <div className="flex items-start gap-3 p-4 bg-[#151515] border border-[#EAE8E2]/20 text-xs text-[#A7A7A7] leading-relaxed">
                <Info className="w-4 h-4 text-[#EAE8E2] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="text-[#EAE8E2] font-semibold block mb-0.5">
                    Checkout Interface Preview — No Live Payment Connected
                  </span>
                  This storefront supports order reservation & Cash on Delivery dispatch
                  preview only. No payment card details are collected or processed.
                </div>
              </div>

              <div className="space-y-5">
                <h2 className="text-xs font-mono uppercase tracking-[0.14em] text-[#666666]">
                  01. Contact Details
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="co-name"
                      className="block text-xs font-mono uppercase tracking-[0.1em] text-[#A7A7A7] mb-2"
                    >
                      Full Name
                    </label>
                    <input
                      id="co-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Full name"
                      className="w-full bg-[#151515] border border-[#EAE8E2]/15 px-4 py-3 text-sm text-[#EAE8E2] placeholder:text-[#666666] focus:outline-none focus:border-[#EAE8E2]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="co-phone"
                      className="block text-xs font-mono uppercase tracking-[0.1em] text-[#A7A7A7] mb-2"
                    >
                      Oman Mobile (+968)
                    </label>
                    <input
                      id="co-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+968 9XXX XXXX"
                      className="w-full bg-[#151515] border border-[#EAE8E2]/15 px-4 py-3 text-sm text-[#EAE8E2] placeholder:text-[#666666] focus:outline-none focus:border-[#EAE8E2]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="co-email"
                    className="block text-xs font-mono uppercase tracking-[0.1em] text-[#A7A7A7] mb-2"
                  >
                    Email Address (For Receipt)
                  </label>
                  <input
                    id="co-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@domain.om"
                    className="w-full bg-[#151515] border border-[#EAE8E2]/15 px-4 py-3 text-sm text-[#EAE8E2] placeholder:text-[#666666] focus:outline-none focus:border-[#EAE8E2]"
                  />
                </div>
              </div>

              <div className="space-y-5 pt-4 border-t border-[#EAE8E2]/10">
                <h2 className="text-xs font-mono uppercase tracking-[0.14em] text-[#666666]">
                  02. Oman Delivery Address
                </h2>

                <div>
                  <label
                    htmlFor="co-gov"
                    className="block text-xs font-mono uppercase tracking-[0.1em] text-[#A7A7A7] mb-2"
                  >
                    Governorate
                  </label>
                  <select
                    id="co-gov"
                    value={governorate}
                    onChange={(e) => setGovernorate(e.target.value)}
                    className="w-full bg-[#151515] border border-[#EAE8E2]/15 px-4 py-3 text-sm text-[#EAE8E2] focus:outline-none focus:border-[#EAE8E2]"
                  >
                    {OMAN_GOVERNORATES.map((gov) => (
                      <option key={gov} value={gov}>
                        {gov}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="co-address"
                    className="block text-xs font-mono uppercase tracking-[0.1em] text-[#A7A7A7] mb-2"
                  >
                    Wilayat, Way Number & Building
                  </label>
                  <input
                    id="co-address"
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Al Qurum, Way 2814, Villa 12"
                    className="w-full bg-[#151515] border border-[#EAE8E2]/15 px-4 py-3 text-sm text-[#EAE8E2] placeholder:text-[#666666] focus:outline-none focus:border-[#EAE8E2]"
                  />
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-[#EAE8E2]/10">
                <h2 className="text-xs font-mono uppercase tracking-[0.14em] text-[#666666]">
                  03. Dispatch Method (Cash on Delivery)
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(
                    [
                      'Muscat Same-Day Courier',
                      'Oman Standard Dispatch',
                    ] as const
                  ).map((method) => {
                    const active = deliveryMethod === method;
                    return (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setDeliveryMethod(method)}
                        className={`p-4 text-left border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#151515] border-[#EAE8E2] text-[#EAE8E2]'
                            : 'bg-[#080808] border-[#EAE8E2]/15 text-[#A7A7A7] hover:border-[#EAE8E2]/30'
                        }`}
                      >
                        <span className="block text-sm font-semibold">{method}</span>
                        <span className="mt-1 block text-xs text-[#666666]">
                          {method === 'Muscat Same-Day Courier'
                            ? 'Same evening within Greater Muscat'
                            : '1–3 business days across Oman'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="submit"
                className="w-full min-h-[52px] py-4 px-8 bg-[#EAE8E2] hover:bg-[#A7A7A7] text-[#080808] text-xs font-bold tracking-[0.14em] uppercase transition-colors cursor-pointer"
              >
                Place Reservation Order — {formatOMR(totalOMR)}
              </button>
            </form>

            {/* Right: Order Summary */}
            <aside className="lg:col-span-5 bg-[#151515] border border-[#EAE8E2]/15 p-6 sm:p-8 lg:sticky lg:top-24 space-y-6">
              <h2 className="font-display text-2xl font-bold tracking-[0.06em]">
                ORDER SUMMARY
              </h2>

              <ul className="divide-y divide-[#EAE8E2]/10">
                {items.map((item) => (
                  <li
                    key={`${item.productId}-${item.size}`}
                    className="py-4 flex items-center gap-4"
                  >
                    <div className="w-16 aspect-[3/4] bg-[#080808] border border-[#EAE8E2]/10 shrink-0 overflow-hidden">
                      <ResilientImage
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[#EAE8E2] truncate">
                        {item.name}
                      </p>
                      <p className="text-xs text-[#A7A7A7] mt-0.5">
                        Size {item.size} × {item.quantity}
                      </p>
                    </div>
                    <span className="font-mono text-sm tabular-nums text-[#EAE8E2]">
                      {formatOMR(item.priceOMR * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-[#EAE8E2]/10 space-y-2.5 text-sm">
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
                  <span>Total (OMR)</span>
                  <span className="font-mono tabular-nums">{formatOMR(totalOMR)}</span>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
};
