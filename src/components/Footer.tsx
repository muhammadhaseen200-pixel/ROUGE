import React from 'react';
import { RouteView } from '../types';

interface FooterProps {
  onNavigate: (route: RouteView) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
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
              Underground streetwear label conceived in Muscat, Oman. Architectural
              silhouettes built for those who reject the ordinary.
            </p>
            <p className="font-mono text-xs text-[#666666] tracking-[0.08em]">
              23.5880° N, 58.3829° E · Muscat, Oman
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
                  Drop 1 Catalogue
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
            </ul>
          </div>

          {/* Drop 1 Release Info */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-[#666666]">
              Drop 1 Archive
            </h3>
            <p className="text-sm text-[#A7A7A7] leading-relaxed">
              Digital lookbook and piece catalogue for Drop 1 in Oman.
            </p>
            <p className="font-mono text-xs text-[#EAE8E2] uppercase tracking-[0.1em]">
              Sizes S — XXL · Omani Rial (OMR)
            </p>
          </div>
        </div>

        {/* Quiet Copyright Strip */}
        <div className="mt-16 pt-8 border-t border-[#EAE8E2]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#666666]">
          <p>© {new Date().getFullYear()} RØGUE Muscat. All rights reserved.</p>
          <p>Drop 1 · Sultanate of Oman</p>
        </div>
      </div>
    </footer>
  );
};
