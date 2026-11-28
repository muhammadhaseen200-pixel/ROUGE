import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { RouteView } from '../types';

interface FooterProps {
  onNavigate: (route: RouteView) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="border-t border-[#EAE8E2]/10 bg-[#080808] text-[#EAE8E2]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-5">
            <span className="font-display text-4xl font-extrabold tracking-[0.12em] text-[#EAE8E2] block">
              RØGUE
            </span>
            <p className="text-sm text-[#A7A7A7] max-w-sm leading-relaxed">
              Underground streetwear label conceived in Muscat, Oman. Heavyweight
              architectural silhouettes built for those who reject the ordinary.
            </p>
            <p className="font-mono text-xs text-[#666666] tracking-[0.08em]">
              23.5880° N, 58.3829° E · Al Qurum, Muscat
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-[#666666]">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-[#A7A7A7]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'shop', initialCategory: 'All' })}
                  className="hover:text-[#EAE8E2] transition-colors cursor-pointer"
                >
                  Shop Catalogue
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ page: 'shop', initialCategory: 'All', onlyNewArrivals: true })
                  }
                  className="hover:text-[#EAE8E2] transition-colors cursor-pointer"
                >
                  New Arrivals
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'collections' })}
                  className="hover:text-[#EAE8E2] transition-colors cursor-pointer"
                >
                  Collections
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'about' })}
                  className="hover:text-[#EAE8E2] transition-colors cursor-pointer"
                >
                  About RØGUE
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'contact' })}
                  className="hover:text-[#EAE8E2] transition-colors cursor-pointer"
                >
                  Contact Studio
                </button>
              </li>
            </ul>
          </div>

          {/* Dispatch List */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-[#666666]">
              Private Dispatch
            </h3>
            <p className="text-sm text-[#A7A7A7] leading-relaxed">
              Early access to numbered capsule drops and Muscat studio pop-ups.
            </p>

            {subscribed ? (
              <div className="flex items-center gap-2.5 py-3 px-4 bg-[#151515] border border-[#EAE8E2]/20 text-xs text-[#EAE8E2]">
                <Check className="w-4 h-4 text-[#EAE8E2]" aria-hidden="true" />
                <span>Registered for Drop 03 priority dispatch.</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex items-stretch">
                <label htmlFor="footer-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email address"
                  className="flex-1 min-w-0 bg-[#151515] border border-[#EAE8E2]/15 px-4 py-3 text-sm text-[#EAE8E2] placeholder:text-[#666666] focus:outline-none focus:border-[#EAE8E2]"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to dispatch"
                  className="px-4 bg-[#EAE8E2] hover:bg-[#A7A7A7] text-[#080808] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Quiet Copyright Strip */}
        <div className="mt-16 pt-8 border-t border-[#EAE8E2]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#666666]">
          <p>© {new Date().getFullYear()} RØGUE Muscat. All rights reserved.</p>
          <p>Prices displayed in Omani Rial (OMR).</p>
        </div>
      </div>
    </footer>
  );
};
