import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Minus, Plus } from 'lucide-react';
import { Perfume, PerfumeSize, Wardrobe, wardrobes } from '../data/perfumes';
import { BottleArtwork } from './BottleArtwork';
import { useCursor } from './CustomCursor';

export interface DropItemPayload {
  perfume: Perfume;
  size: PerfumeSize;
  quantity: number;
  sourceRect?: DOMRect;
}

interface WardrobeSplitStageProps {
  onAddItems: (items: DropItemPayload[]) => void;
}

const SIZES: PerfumeSize[] = ['30ml', '50ml', '100ml'];

export const WardrobeSplitStage: React.FC<WardrobeSplitStageProps> = ({ onAddItems }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredBottleId, setHoveredBottleId] = useState<string | null>(null);
  const { setCursorLabel } = useCursor();
  const bottleRefs = React.useRef<Record<string, HTMLDivElement | null>>({});

  // Per-bottle selected size and quantity state across wardrobes
  const [selectedSizes, setSelectedSizes] = useState<Record<string, PerfumeSize>>(() => {
    const initial: Record<string, PerfumeSize> = {};
    wardrobes.forEach((w) =>
      w.bottles.forEach((b) => {
        initial[b.id] = '50ml';
      }),
    );
    return initial;
  });

  const [quantities, setQuantities] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    wardrobes.forEach((w) =>
      w.bottles.forEach((b) => {
        initial[b.id] = 1;
      }),
    );
    return initial;
  });

  const activeWardrobe: Wardrobe = wardrobes[activeIndex];
  const prevIndex = (activeIndex - 1 + wardrobes.length) % wardrobes.length;
  const nextIndex = (activeIndex + 1) % wardrobes.length;

  const prevWardrobe = wardrobes[prevIndex];
  const nextWardrobe = wardrobes[nextIndex];

  const handleStep = (dir: -1 | 1) => {
    setActiveIndex((prev) => (prev + dir + wardrobes.length) % wardrobes.length);
  };

  const handleSizeChange = (perfumeId: string, size: PerfumeSize) => {
    setSelectedSizes((prev) => ({ ...prev, [perfumeId]: size }));
  };

  const handleQtyChange = (perfumeId: string, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [perfumeId]: Math.max(1, Math.min(9, (prev[perfumeId] ?? 1) + delta)),
    }));
  };

  const wardrobeTotalPrice = activeWardrobe.bottles.reduce((sum, bottle) => {
    const size = selectedSizes[bottle.id] ?? '50ml';
    return sum + bottle.sizes[size];
  }, 0);

  const handleAddSingle = (
    bottle: Perfume,
    event: React.MouseEvent<HTMLButtonElement>,
  ) => {
    const size = selectedSizes[bottle.id] ?? '50ml';
    const quantity = quantities[bottle.id] ?? 1;
    const bottleRect = bottleRefs.current[bottle.id]?.getBoundingClientRect();
    const fallbackRect = event.currentTarget.getBoundingClientRect();
    onAddItems([{ perfume: bottle, size, quantity, sourceRect: bottleRect ?? fallbackRect }]);
  };

  const handleAddWardrobe = (event: React.MouseEvent<HTMLButtonElement>) => {
    const fallbackRect = event.currentTarget.getBoundingClientRect();
    const payload: DropItemPayload[] = activeWardrobe.bottles.map((bottle, idx) => {
      const bottleRect = bottleRefs.current[bottle.id]?.getBoundingClientRect();
      return {
        perfume: bottle,
        size: selectedSizes[bottle.id] ?? '50ml',
        quantity: 1,
        sourceRect:
          bottleRect ??
          new DOMRect(
            fallbackRect.left + (idx - 1) * 54 + fallbackRect.width / 2 - 20,
            fallbackRect.top - 40,
            72,
            100,
          ),
      };
    });
    onAddItems(payload);
  };

  return (
    <section
      id="wardrobes"
      className="relative bg-[#F6F4F0] border-b border-[#E5E2DC] lg:min-h-screen flex items-stretch"
    >
      <div className="max-w-[1440px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* LEFT COLUMN (50%): Interactive Wardrobe Carousel */}
        <div className="lg:col-span-6 relative border-b lg:border-b-0 lg:border-r border-[#E5E2DC] px-6 md:px-10 py-12 lg:py-16 flex flex-col justify-between overflow-hidden bg-[#F2EFEA]">
          <div className="flex items-center justify-between gap-4 z-10">
            <div>
              <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#141414]/60">
                Shop the Scent Wardrobe
              </p>
              <p className="font-serif text-xl text-[#141414] mt-1 tabular-nums">
                {activeWardrobe.number} / 0{wardrobes.length}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous scent wardrobe"
                onClick={() => handleStep(-1)}
                onMouseEnter={() => setCursorLabel('PREV')}
                onMouseLeave={() => setCursorLabel(null)}
                className="w-10 h-10 flex items-center justify-center border border-[#E5E2DC] bg-[#F6F4F0] hover:border-[#141414] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4 stroke-[1.5]" />
              </button>
              <button
                type="button"
                aria-label="Next scent wardrobe"
                onClick={() => handleStep(1)}
                onMouseEnter={() => setCursorLabel('NEXT')}
                onMouseLeave={() => setCursorLabel(null)}
                className="w-10 h-10 flex items-center justify-center border border-[#E5E2DC] bg-[#F6F4F0] hover:border-[#141414] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4 stroke-[1.5]" />
              </button>
            </div>
          </div>

          {/* 3-Up Spatial Carousel Stage */}
          <div className="relative my-8 lg:my-auto h-[420px] sm:h-[490px] flex items-center justify-center select-none">
            {/* Left Side Preview (Previous) */}
            <button
              type="button"
              onClick={() => handleStep(-1)}
              onMouseEnter={() => setCursorLabel('PREV')}
              onMouseLeave={() => setCursorLabel(null)}
              aria-label={`Select ${prevWardrobe.title}`}
              className="hidden sm:block absolute left-[-6%] w-[36%] aspect-[3/4] overflow-hidden opacity-45 blur-[1.5px] scale-90 hover:opacity-65 transition-all duration-300 border border-[#E5E2DC] cursor-none"
            >
              <img
                src={prevWardrobe.trayImage}
                alt={prevWardrobe.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </button>

            {/* Right Side Preview (Next) */}
            <button
              type="button"
              onClick={() => handleStep(1)}
              onMouseEnter={() => setCursorLabel('NEXT')}
              onMouseLeave={() => setCursorLabel(null)}
              aria-label={`Select ${nextWardrobe.title}`}
              className="hidden sm:block absolute right-[-6%] w-[36%] aspect-[3/4] overflow-hidden opacity-45 blur-[1.5px] scale-90 hover:opacity-65 transition-all duration-300 border border-[#E5E2DC] cursor-none"
            >
              <img
                src={nextWardrobe.trayImage}
                alt={nextWardrobe.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </button>

            {/* Active Center Tray Composition (Draggable horizontally) */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeWardrobe.id}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.22}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -55) handleStep(1);
                  else if (info.offset.x > 55) handleStep(-1);
                }}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={() => setCursorLabel('SMELL')}
                onMouseLeave={() => setCursorLabel(null)}
                className="relative z-10 w-[76%] sm:w-[64%] max-w-[390px] aspect-[3/4] overflow-hidden border border-[#E5E2DC] bg-[#EAE6DE] shadow-[0_24px_54px_rgba(20,20,20,0.12)] cursor-grab active:cursor-grabbing"
              >
                <img
                  src={activeWardrobe.trayImage}
                  alt={`${activeWardrobe.title} three-bottle fragrance arrangement`}
                  referrerPolicy="no-referrer"
                  draggable={false}
                  className="w-full h-full object-cover pointer-events-none"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#141414]/65 via-[#141414]/20 to-transparent text-[#F6F4F0]">
                  <p className="text-[10px] tracking-[0.14em] uppercase opacity-80">
                    Drag or click side trays
                  </p>
                  <p className="font-serif text-lg tracking-wide mt-0.5">
                    {activeWardrobe.title}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Wardrobe Selector Index Tabs */}
          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#E5E2DC]">
            {wardrobes.map((w, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`px-3.5 py-2 text-[10px] font-medium tracking-[0.14em] uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#141414] text-[#F6F4F0]'
                      : 'bg-transparent text-[#141414]/65 border border-[#E5E2DC] hover:border-[#141414]/40 hover:text-[#141414]'
                  }`}
                >
                  {w.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT COLUMN (50%): Synced Fragrance Breakdown */}
        <div className="lg:col-span-6 px-6 md:px-10 py-12 lg:py-16 flex flex-col justify-between bg-[#F6F4F0]">
          {/* Header: IN THIS WARDROBE */}
          <div>
            <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#141414]/55">
              IN THIS WARDROBE
            </p>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeWardrobe.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="mt-2"
              >
                <h2 className="font-serif text-[clamp(1.85rem,3vw,2.65rem)] leading-[1.08] tracking-[-0.015em] text-[#141414]">
                  {activeWardrobe.title}
                </h2>
                <p className="mt-2.5 text-[14px] leading-[1.6] text-[#141414]/75 max-w-xl">
                  {activeWardrobe.mood}
                </p>
                <p className="mt-2 text-[11px] tracking-[0.06em] text-[#141414]/60">
                  <span className="uppercase tracking-[0.14em] text-[#B89B6A] font-medium mr-2">
                    Layering Ritual
                  </span>
                  {activeWardrobe.layeringOrder}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* 3-Column Bottle Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-8">
            {activeWardrobe.bottles.map((bottle) => {
              const activeSize = selectedSizes[bottle.id] ?? '50ml';
              const qty = quantities[bottle.id] ?? 1;
              const unitPrice = bottle.sizes[activeSize];
              const isExtrait = bottle.concentration === 'Extrait de Parfum';

              const isHovered = hoveredBottleId === bottle.id;

              return (
                <motion.div
                  key={bottle.id}
                  onMouseEnter={() => setHoveredBottleId(bottle.id)}
                  onMouseLeave={() => setHoveredBottleId(null)}
                  animate={{ y: isHovered ? -3 : 0 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className={`flex flex-col justify-between border bg-[#F8F6F2] p-4 transition-colors ${
                    isHovered
                      ? 'border-[#141414]/45 shadow-[0_14px_34px_rgba(20,20,20,0.07)]'
                      : 'border-[#E5E2DC]'
                  }`}
                >
                  {/* Bottle Cutout Stage + Animated Hover Description */}
                  <div
                    ref={(el) => {
                      bottleRefs.current[bottle.id] = el;
                    }}
                    className="relative flex items-end justify-center h-44 pt-2 pb-3 border-b border-[#E5E2DC]/70 overflow-hidden"
                  >
                    <motion.div
                      animate={{
                        y: isHovered ? -14 : 0,
                        scale: isHovered ? 1.06 : 1,
                        rotate: isHovered ? -1.5 : 0,
                      }}
                      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                      className="flex items-end justify-center origin-bottom"
                    >
                      <BottleArtwork perfume={bottle} className="w-24 h-36" showShadow={!isHovered} />
                    </motion.div>

                    <AnimatePresence>
                      {isHovered && (
                        <motion.div
                          initial={{ opacity: 0, y: 18 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 14 }}
                          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                          className="absolute inset-x-0 bottom-0 px-2.5 py-2.5 bg-[#F6F4F0]/92 backdrop-blur-md border-t border-[#E5E2DC]"
                        >
                          <p className="font-serif italic text-[12px] leading-[1.35] text-[#141414]">
                            “{bottle.poeticNote}”
                          </p>
                          <p className="mt-1 text-[9px] tracking-[0.12em] uppercase text-[#B89B6A] truncate">
                            {bottle.family}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Metadata */}
                  <div className="pt-3.5 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="font-serif text-xl leading-tight text-[#141414]">
                          {bottle.name}
                        </h3>
                        <span className="text-[13px] font-medium tabular-nums text-[#141414]">
                          ${unitPrice * qty}
                        </span>
                      </div>

                      <p
                        className={`mt-1 text-[10px] tracking-[0.12em] uppercase font-medium ${
                          isExtrait ? 'text-[#B89B6A]' : 'text-[#141414]/55'
                        }`}
                      >
                        {bottle.concentration}
                      </p>

                      <p className="mt-2 font-serif italic text-[13px] leading-snug text-[#141414]/75">
                        {bottle.keyNotes}
                      </p>
                    </div>

                    {/* Volume Selector Pills + Stepper + ADD */}
                    <div className="space-y-2.5 pt-2">
                      <div className="grid grid-cols-3 gap-1">
                        {SIZES.map((size) => {
                          const selected = activeSize === size;
                          return (
                            <button
                              key={size}
                              type="button"
                              onClick={() => handleSizeChange(bottle.id, size)}
                              className={`py-1.5 text-[10px] font-medium tracking-[0.1em] uppercase transition-colors cursor-pointer ${
                                selected
                                  ? 'bg-[#141414] text-[#F6F4F0]'
                                  : 'bg-[#F6F4F0] text-[#141414]/65 border border-[#E5E2DC] hover:text-[#141414]'
                              }`}
                            >
                              {size}
                            </button>
                          );
                        })}
                      </div>

                      <div className="flex items-center gap-1.5">
                        <div className="flex items-center justify-between border border-[#E5E2DC] bg-[#F6F4F0] h-9 px-1.5 shrink-0">
                          <button
                            type="button"
                            aria-label={`Decrease ${bottle.name} quantity`}
                            onClick={() => handleQtyChange(bottle.id, -1)}
                            className="w-6 h-7 flex items-center justify-center text-[#141414]/70 hover:text-[#141414] cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-5 text-center text-[11px] font-medium tabular-nums">
                            {qty}
                          </span>
                          <button
                            type="button"
                            aria-label={`Increase ${bottle.name} quantity`}
                            onClick={() => handleQtyChange(bottle.id, 1)}
                            className="w-6 h-7 flex items-center justify-center text-[#141414]/70 hover:text-[#141414] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={(e) => handleAddSingle(bottle, e)}
                          onMouseEnter={() => setCursorLabel('ADD')}
                          onMouseLeave={() => setCursorLabel(null)}
                          className="flex-1 h-9 bg-[#141414] text-[#F6F4F0] text-[10px] font-medium tracking-[0.16em] uppercase hover:bg-[#2C2C2C] transition-colors whitespace-nowrap cursor-pointer"
                        >
                          ADD
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Wardrobe Bundle Bar */}
          <div className="border-t border-[#E5E2DC] pt-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div>
              <p className="text-[10px] font-medium tracking-[0.14em] uppercase text-[#141414]/55">
                Three-Bottle Layering Set
              </p>
              <div className="flex items-baseline gap-2.5 mt-0.5">
                <span className="font-serif text-2xl text-[#141414] tabular-nums">
                  ${wardrobeTotalPrice}
                </span>
                <span className="text-[11px] text-[#141414]/60">
                  Includes complimentary travertine layering tray
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleAddWardrobe}
              onMouseEnter={() => setCursorLabel('ADD')}
              onMouseLeave={() => setCursorLabel(null)}
              className="px-7 py-3.5 bg-[#141414] text-[#F6F4F0] text-[11px] font-medium tracking-[0.16em] uppercase hover:bg-[#2C2C2C] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F4F0]"
            >
              COMPLETE THE WARDROBE
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
