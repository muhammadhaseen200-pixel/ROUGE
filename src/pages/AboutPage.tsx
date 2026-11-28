import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { RouteView } from '../types';
import { ResilientImage } from '../components/ResilientImage';

interface AboutPageProps {
  onNavigate: (route: RouteView) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-[#080808] text-[#EAE8E2] min-h-screen">
      {/* Editorial Header */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 pt-14 lg:pt-24 pb-16 border-b border-[#EAE8E2]/10">
        <p className="font-mono text-xs tracking-[0.18em] text-[#666666] uppercase">
          RØGUE Manifesto · Muscat, Oman
        </p>
        <h1 className="mt-4 font-display text-[clamp(3.25rem,8vw,6.75rem)] font-extrabold leading-[0.9] tracking-[0.03em] text-[#EAE8E2] max-w-5xl">
          WE WERE NEVER MADE TO FIT IN.
        </h1>
      </section>

      {/* Editorial Story Grid */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-6 space-y-6 max-w-2xl">
            <p className="text-xl sm:text-2xl text-[#EAE8E2] font-medium leading-snug">
              RØGUE is an underground streetwear house built in Muscat for individuals
              who refuse safe, mass-produced conformity.
            </p>
            <p className="text-base text-[#A7A7A7] leading-relaxed">
              We draw from the raw tension of Oman’s landscape—weathered Hajar stone,
              desert twilight, and stark contemporary concrete—translating them into
              bold silhouettes with uncompromising presence.
            </p>
            <p className="text-base text-[#A7A7A7] leading-relaxed">
              Drop 1 marks our opening chapter. Instead of chasing seasonal noise, every
              piece is built around deliberate wide proportions and dark minimal discipline.
            </p>
          </div>

          <div className="lg:col-span-6 border-t border-[#EAE8E2]/10 divide-y divide-[#EAE8E2]/10">
            <div className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6">
              <span className="sm:col-span-4 font-mono text-xs uppercase tracking-[0.14em] text-[#666666]">
                01. Individuality
              </span>
              <p className="sm:col-span-8 text-sm text-[#A7A7A7] leading-relaxed">
                Boxy proportions and stark monochrome tones built for self-expression
                without loud branding.
              </p>
            </div>
            <div className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6">
              <span className="sm:col-span-4 font-mono text-xs uppercase tracking-[0.14em] text-[#666666]">
                02. Drop 1
              </span>
              <p className="sm:col-span-8 text-sm text-[#A7A7A7] leading-relaxed">
                Numbered inaugural release featuring oversized tees, gothic flame
                hoodies, track jackets, and wide-leg sweatpants.
              </p>
            </div>
            <div className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6">
              <span className="sm:col-span-4 font-mono text-xs uppercase tracking-[0.14em] text-[#666666]">
                03. Muscat Underground
              </span>
              <p className="sm:col-span-8 text-sm text-[#A7A7A7] leading-relaxed">
                Conceived and directed in Muscat, Oman—uniting a growing Gulf and
                global underground creative community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Wide Campaign Frame & CTA */}
      <section className="border-t border-[#EAE8E2]/10 bg-[#151515]/40">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-16 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="aspect-[16/9] max-h-[540px] w-full overflow-hidden border border-[#EAE8E2]/10 bg-[#151515]"
          >
            <ResilientImage
              src="/src/assets/images/hero_rogue_skeleton_drop1_1795893110052.jpg"
              alt="RØGUE Drop 1 wide campaign frame"
              fallbackLabel="RØGUE Muscat"
              className="w-full h-full object-cover"
            />
          </motion.div>

          <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <p className="font-display text-3xl sm:text-4xl font-bold tracking-[0.04em]">
              REJECT THE ORDINARY. EXPLORE DROP 1.
            </p>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'shop', initialCategory: 'All' })}
              className="inline-flex items-center gap-3 min-h-[48px] px-7 py-3.5 bg-[#EAE8E2] hover:bg-[#A7A7A7] text-[#080808] text-xs font-bold tracking-[0.14em] uppercase transition-colors cursor-pointer shrink-0"
            >
              <span>Explore Drop 1</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
