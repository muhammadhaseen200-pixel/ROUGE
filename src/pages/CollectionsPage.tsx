import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { RouteView } from '../types';
import { ResilientImage } from '../components/ResilientImage';

interface CollectionsPageProps {
  onNavigate: (route: RouteView) => void;
}

export const CollectionsPage: React.FC<CollectionsPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-[#080808] text-[#EAE8E2] min-h-screen">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-12 lg:py-20">
        <div className="pb-12 border-b border-[#EAE8E2]/10 max-w-3xl">
          <p className="font-mono text-xs tracking-[0.18em] text-[#666666] uppercase">
            Capsule Release
          </p>
          <h1 className="mt-2 font-display text-5xl sm:text-7xl font-extrabold tracking-[0.04em] text-[#EAE8E2]">
            DROP 1
          </h1>
          <p className="mt-4 text-base text-[#A7A7A7] leading-relaxed">
            RØGUE releases focused, limited-edition drops rather than seasonal cycles.
            Drop 1 sets the tone from Muscat: stark silhouettes, oversized volume, and
            undiluted street identity.
          </p>
        </div>

        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch"
        >
          <div className="lg:col-span-7 overflow-hidden bg-[#151515] border border-[#EAE8E2]/10">
            <ResilientImage
              src="/src/assets/images/hero_rogue_skeleton_drop1_1795893110052.jpg"
              alt="RØGUE Drop 1 brutalist campaign frame"
              fallbackLabel="RØGUE Drop 1"
              className="w-full h-full min-h-[380px] lg:max-h-[560px] object-cover"
            />
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              <div className="flex items-center gap-3 text-xs font-mono text-[#666666] uppercase tracking-[0.14em]">
                <span>Drop 1</span>
                <span aria-hidden="true">·</span>
                <span>Muscat, Oman</span>
              </div>

              <h2 className="mt-4 font-display text-4xl sm:text-5xl font-bold tracking-[0.04em] text-[#EAE8E2]">
                REJECT THE ORDINARY
              </h2>

              <p className="mt-5 text-sm sm:text-base text-[#A7A7A7] leading-relaxed">
                Five foundational pieces spanning oversized graphic tees,
                gothic flame zip hoodies, paneled track jackets, and wide-leg sweatpants.
              </p>
            </div>

            <div className="mt-10 pt-6 border-t border-[#EAE8E2]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="font-mono text-xs text-[#A7A7A7]">
                5 Drop 1 Silhouettes
              </span>

              <button
                type="button"
                onClick={() =>
                  onNavigate({ page: 'shop', initialCategory: 'All' })
                }
                className="inline-flex items-center justify-center gap-2.5 min-h-[44px] px-6 py-3 bg-[#EAE8E2] hover:bg-[#A7A7A7] text-[#080808] text-xs font-bold tracking-[0.12em] uppercase transition-colors cursor-pointer"
              >
                <span>Explore Drop 1</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </motion.article>
      </div>
    </div>
  );
};
