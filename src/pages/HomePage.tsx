import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { PRODUCTS } from '../data/products';
import { RouteView } from '../types';
import { ProductCard } from '../components/ProductCard';
import { MagneticButton } from '../components/MagneticButton';
import { ResilientImage } from '../components/ResilientImage';

interface HomePageProps {
  onNavigate: (route: RouteView) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const featuredProducts = PRODUCTS.filter((p) => p.isFeatured).slice(0, 6);

  return (
    <div className="bg-[#080808] text-[#EAE8E2]">
      {/* 1. Full-Screen Cinematic Hero */}
      <section className="relative min-h-[calc(100vh-4rem)] w-full flex items-end overflow-hidden border-b border-[#EAE8E2]/10">
        {/* Background Campaign Photography */}
        <div className="absolute inset-0">
          <ResilientImage
            src="/src/assets/images/hero_rogue_skeleton_street_1795890087811.jpg"
            alt="RØGUE Drop 01 hooded skeleton figure with layered silver chains, oversized black hoodie, and baggy distressed denim leaning against concrete pillar"
            loading="eager"
            fallbackLabel="RØGUE Campaign"
            className="w-full h-full object-cover object-center scale-[1.01]"
          />
          {/* Measured multi-stop scrim + radial spotlight for contrast */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/55 to-[#080808]/35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(234,232,226,0.06)_0%,rgba(8,8,8,0.65)_75%)]"
          />
        </div>

        {/* Hero Typography & Primary CTA */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12 pb-14 sm:pb-20 pt-24">
          <div className="max-w-5xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="font-mono text-xs tracking-[0.22em] text-[#A7A7A7] uppercase mb-4"
            >
              Muscat, Oman · Drop 01 & 02
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[clamp(4.5rem,13vw,10.5rem)] font-extrabold leading-[0.88] tracking-[0.04em] text-[#EAE8E2]"
            >
              RØGUE
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 flex flex-col sm:flex-row sm:items-end justify-between gap-8 border-t border-[#EAE8E2]/15 pt-6"
            >
              <div className="space-y-2 max-w-md">
                <p className="font-display text-2xl sm:text-3xl font-bold tracking-[0.06em] text-[#EAE8E2]">
                  REJECT THE ORDINARY.
                </p>
                <p className="text-sm text-[#A7A7A7] leading-relaxed">
                  Underground luxury streetwear engineered in small numbered runs.
                  Heavyweight 320–360 GSM cotton, mineral washes, and raw architectural silhouettes.
                </p>
              </div>

              <div className="shrink-0">
                <MagneticButton
                  type="button"
                  onClick={() => onNavigate({ page: 'shop', initialCategory: 'All' })}
                  className="inline-flex items-center gap-3 min-h-[48px] px-7 py-3.5 bg-[#EAE8E2] hover:bg-[#A7A7A7] text-[#080808] text-xs font-bold tracking-[0.14em] uppercase transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EAE8E2]"
                >
                  <span className="whitespace-nowrap">Shop the Collection</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </MagneticButton>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Featured Collection Grid */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-20 lg:py-28">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-10 border-b border-[#EAE8E2]/10">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-[#666666] uppercase">
              01. Curated Release
            </p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-[0.04em] text-[#EAE8E2]">
              THE UNIFORM OF DEFIANCE
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate({ page: 'shop', initialCategory: 'All' })}
            className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.12em] uppercase text-[#EAE8E2] hover:text-[#A7A7A7] transition-colors cursor-pointer self-start sm:self-auto whitespace-nowrap shrink-0"
          >
            <span>View Full Catalogue</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {featuredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.45,
                delay: (index % 3) * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <ProductCard
                product={product}
                onSelectProduct={(slug) => onNavigate({ page: 'product', slug })}
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. Brand Manifesto Split Section */}
      <section className="border-t border-[#EAE8E2]/10 bg-[#151515]/50">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-20 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Editorial Portrait */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 overflow-hidden border border-[#EAE8E2]/10 bg-[#151515]"
            >
              <ResilientImage
                src="/src/assets/images/manifesto_rogue_stilllife_1795799490371.jpg"
                alt="RØGUE heavyweight streetwear garments and steel hardware arranged on a concrete monolith"
                fallbackLabel="RØGUE Manifesto"
                className="w-full h-full min-h-[420px] lg:h-full object-cover"
              />
            </motion.div>

            {/* Manifesto Text & Craft Specs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex flex-col justify-between py-2"
            >
              <div>
                <p className="font-mono text-xs tracking-[0.18em] text-[#666666] uppercase">
                  02. Brand Ethos
                </p>
                <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[0.95] tracking-[0.03em] text-[#EAE8E2]">
                  WE WERE NEVER MADE TO FIT IN.
                </h2>
                <p className="mt-6 text-base text-[#A7A7A7] leading-relaxed max-w-xl">
                  Born in Muscat between brutalist stone and late-night asphalt, RØGUE
                  dismantles disposable fashion. Every garment is cut for deliberate
                  presence—oversized blocks, mineral-aged textures, and industrial hardware
                  that refuse to whisper.
                </p>
              </div>

              <div className="mt-10 border-t border-[#EAE8E2]/10 divide-y divide-[#EAE8E2]/10">
                <div className="py-4 flex items-baseline justify-between gap-4">
                  <span className="text-xs font-mono uppercase tracking-[0.12em] text-[#666666]">
                    Fabric Weight
                  </span>
                  <span className="text-sm text-[#EAE8E2] font-mono tabular-nums">
                    300 — 360 GSM Combed Cotton
                  </span>
                </div>
                <div className="py-4 flex items-baseline justify-between gap-4">
                  <span className="text-xs font-mono uppercase tracking-[0.12em] text-[#666666]">
                    Finishing
                  </span>
                  <span className="text-sm text-[#EAE8E2]">
                    Enzyme & Mineral Garment Dye
                  </span>
                </div>
                <div className="py-4 flex items-baseline justify-between gap-4">
                  <span className="text-xs font-mono uppercase tracking-[0.12em] text-[#666666]">
                    Origin
                  </span>
                  <span className="text-sm text-[#EAE8E2]">
                    Designed in Muscat, Oman
                  </span>
                </div>
              </div>

              <div className="mt-10">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'about' })}
                  className="inline-flex items-center gap-3 min-h-[44px] px-6 py-3 border border-[#EAE8E2]/25 hover:bg-[#EAE8E2] hover:text-[#080808] text-xs font-semibold tracking-[0.12em] uppercase transition-colors cursor-pointer"
                >
                  <span>Read Brand Story</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};
