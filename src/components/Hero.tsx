import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { HERO_IMAGE } from '../data/perfumes';
import { useCursor } from './CustomCursor';

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { setCursorLabel } = useCursor();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const bottleY = useTransform(scrollYProgress, [0, 1], [0, -38]);
  const causticOpacity = useTransform(scrollYProgress, [0, 0.7], [0.75, 0.15]);
  const causticScale = useTransform(scrollYProgress, [0, 1], [1, 1.14]);
  const mistDrift = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative overflow-hidden bg-[#F6F4F0] border-b border-[#E5E2DC] min-h-[calc(100vh-4rem)] flex flex-col justify-between"
    >
      {/* Subtle scroll-triggered mist & glass refraction layer */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: causticOpacity, scale: causticScale, x: mistDrift }}
        className="pointer-events-none absolute inset-0 caustic-ambient"
      />

      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 md:px-10 pt-10 pb-12 md:pt-14 md:pb-16 flex-1 flex flex-col justify-between gap-10">
        {/* Editorial Heading Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#141414]/60 mb-4">
              Botanical &amp; Mineral Perfumery
            </p>
            <h1 className="font-serif text-[clamp(2.8rem,5.4vw,5rem)] leading-[0.96] tracking-[-0.025em] font-normal text-[#141414] text-balance">
              Architecture in Mist
            </h1>
          </div>

          <div className="lg:col-span-5 lg:pb-1 flex flex-col items-start lg:items-end justify-end gap-4">
            <p className="text-[15px] leading-[1.6] text-[#141414]/75 max-w-md lg:text-right">
              Small-batch botanical distillations and mineral accords composed for spatial layering on skin and raw linen.
            </p>
          </div>
        </div>

        {/* Centered Floating Hero Bottle Showcase */}
        <div className="relative flex flex-col items-center justify-center my-auto py-2">
          <motion.div
            style={{ y: bottleY }}
            onMouseEnter={() => setCursorLabel('SMELL')}
            onMouseLeave={() => setCursorLabel(null)}
            className="relative w-full max-w-[920px] aspect-[16/9] overflow-hidden border border-[#E5E2DC] bg-[#ECE9E2] shadow-[0_24px_60px_rgba(20,20,20,0.06)] cursor-none"
          >
            <img
              src={HERO_IMAGE}
              alt="SILLAGE signature architectural perfume bottle resting on honed warm travertine with soft morning glass caustics"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
            {/* Delicate floating glass refraction highlight */}
            <motion.div
              aria-hidden="true"
              style={{ opacity: causticOpacity }}
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/15 to-transparent"
            />
          </motion.div>
        </div>

        {/* Bottom Anchor Strip */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-4 border-t border-[#E5E2DC]">
          <div className="flex items-center gap-3 text-[11px] tracking-[0.14em] uppercase text-[#141414]/60">
            <span>Grasse Extraction</span>
            <span aria-hidden="true">·</span>
            <span>24%–32% Oil Concentration</span>
            <span aria-hidden="true">·</span>
            <span>Refillable Flacons</span>
          </div>

          <a
            href="#wardrobes"
            className="inline-flex items-center gap-3 px-6 py-3 bg-[#141414] text-[#F6F4F0] text-[11px] font-medium tracking-[0.15em] uppercase hover:bg-[#2A2A2A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F4F0]"
          >
            <span>EXPLORE SCENT WARDROBES</span>
            <ArrowDown className="w-3.5 h-3.5 stroke-[1.5]" />
          </a>
        </div>
      </div>
    </section>
  );
};
