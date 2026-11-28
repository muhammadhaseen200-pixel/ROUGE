import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { RouteView } from '../types';
import { ResilientImage } from '../components/ResilientImage';

interface CollectionsPageProps {
  onNavigate: (route: RouteView) => void;
}

const CAPSULES = [
  {
    id: 'Drop 01 · Al Hajar Concrete',
    index: 'Capsule 01',
    title: 'AL HAJAR CONCRETE',
    season: 'Autumn / Winter Muscat',
    description:
      'Inspired by the jagged limestone ridges and raw monolithic concrete rising along the Muscat coast. Sun-faded obsidian jersey, bone mineral dyes, and rigid 14oz acid-washed denim built for deliberate proportion.',
    image: '/src/assets/images/hero_rogue_skeleton_street_1795890087811.jpg',
    piecesCount: '5 Numbered Silhouettes',
  },
  {
    id: 'Drop 02 · Nocturne Utility',
    index: 'Capsule 02',
    title: 'NOCTURNE UTILITY',
    season: 'Late Night Archive',
    description:
      'Engineered for after-hours movement. High-density ripstop cargo trousers, 1680D ballistic nylon carry hardware, and cropped heavyweight twill field shirts finished with matte anodized clasps.',
    image: '/src/assets/images/prod_cargo_studio_v2_1795799752289.jpg',
    piecesCount: '5 Numbered Silhouettes',
  },
];

export const CollectionsPage: React.FC<CollectionsPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-[#080808] text-[#EAE8E2] min-h-screen">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-12 lg:py-20">
        <div className="pb-12 border-b border-[#EAE8E2]/10 max-w-3xl">
          <p className="font-mono text-xs tracking-[0.18em] text-[#666666] uppercase">
            Seasonal Capsules
          </p>
          <h1 className="mt-2 font-display text-5xl sm:text-7xl font-extrabold tracking-[0.04em] text-[#EAE8E2]">
            COLLECTIONS
          </h1>
          <p className="mt-4 text-base text-[#A7A7A7] leading-relaxed">
            RØGUE releases focused, limited-edition capsules rather than endless seasonal cycles.
            Each drop explores a specific material tension between desert heat and architectural armor.
          </p>
        </div>

        <div className="mt-14 space-y-24">
          {CAPSULES.map((capsule, idx) => (
            <motion.article
              key={capsule.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch border-b border-[#EAE8E2]/10 pb-20 last:border-b-0"
            >
              <div
                className={`lg:col-span-7 overflow-hidden bg-[#151515] border border-[#EAE8E2]/10 ${
                  idx % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <ResilientImage
                  src={capsule.image}
                  alt={capsule.title}
                  fallbackLabel={capsule.title}
                  className="w-full h-full min-h-[380px] lg:max-h-[560px] object-cover"
                />
              </div>

              <div
                className={`lg:col-span-5 flex flex-col justify-between py-2 ${
                  idx % 2 === 1 ? 'lg:order-1' : ''
                }`}
              >
                <div>
                  <div className="flex items-center gap-3 text-xs font-mono text-[#666666] uppercase tracking-[0.14em]">
                    <span>{capsule.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{capsule.season}</span>
                  </div>

                  <h2 className="mt-4 font-display text-4xl sm:text-5xl font-bold tracking-[0.04em] text-[#EAE8E2]">
                    {capsule.title}
                  </h2>

                  <p className="mt-5 text-sm sm:text-base text-[#A7A7A7] leading-relaxed">
                    {capsule.description}
                  </p>
                </div>

                <div className="mt-10 pt-6 border-t border-[#EAE8E2]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <span className="font-mono text-xs text-[#A7A7A7]">
                    {capsule.piecesCount}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      onNavigate({
                        page: 'shop',
                        initialCategory: 'All',
                        initialCapsule: capsule.id,
                      })
                    }
                    className="inline-flex items-center justify-center gap-2.5 min-h-[44px] px-6 py-3 bg-[#EAE8E2] hover:bg-[#A7A7A7] text-[#080808] text-xs font-bold tracking-[0.12em] uppercase transition-colors cursor-pointer"
                  >
                    <span>Shop Capsule</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
};
