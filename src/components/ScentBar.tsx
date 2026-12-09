import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { Perfume, PerfumeSize, scentBarPerfumes, catalogPerfumes } from '../data/perfumes';
import { BottleArtwork } from './BottleArtwork';
import { useCursor } from './CustomCursor';
import { DropItemPayload } from './WardrobeSplitStage';

interface ScentBarProps {
  focusedPerfumeId: string | null;
  onSelectPerfumeId: (id: string | null) => void;
  onAddItems: (items: DropItemPayload[]) => void;
}

const SIZES: PerfumeSize[] = ['30ml', '50ml', '100ml'];

export const ScentBar: React.FC<ScentBarProps> = ({
  focusedPerfumeId,
  onSelectPerfumeId,
  onAddItems,
}) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [focusSize, setFocusSize] = useState<PerfumeSize>('50ml');
  const focusBottleRef = React.useRef<HTMLDivElement | null>(null);
  const { setCursorLabel } = useCursor();

  const focusedPerfume: Perfume | null = focusedPerfumeId
    ? catalogPerfumes.find((p) => p.id === focusedPerfumeId) ?? null
    : null;

  const hoveredPerfume: Perfume | null = hoveredId
    ? scentBarPerfumes.find((p) => p.id === hoveredId) ?? null
    : null;

  // Reset default focus volume whenever a different fragrance is focused
  useEffect(() => {
    if (focusedPerfumeId) {
      setFocusSize('50ml');
    }
  }, [focusedPerfumeId]);

  const handleAddFocused = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (!focusedPerfume) return;
    const rect =
      focusBottleRef.current?.getBoundingClientRect() ??
      event.currentTarget.getBoundingClientRect();
    onAddItems([
      {
        perfume: focusedPerfume,
        size: focusSize,
        quantity: 1,
        sourceRect: rect,
      },
    ]);
  };

  const renderDots = (score: number, label: string) => (
    <div className="flex items-center justify-between gap-4 py-2 border-b border-[#E5E2DC]">
      <span className="text-[10px] font-medium tracking-[0.14em] uppercase text-[#141414]/65">
        {label}
      </span>
      <div className="flex items-center gap-2" aria-label={`${label}: ${score} out of 5`}>
        <div className="flex items-center gap-1.5">
          {[1, 2, 3, 4, 5].map((dot) => (
            <span
              key={dot}
              className={`w-2 h-2 rounded-full transition-colors ${
                dot <= score ? 'bg-[#141414]' : 'bg-[#E5E2DC]'
              }`}
            />
          ))}
        </div>
        <span className="text-[11px] font-mono tabular-nums text-[#141414]/60 ml-1">
          {score}/5
        </span>
      </div>
    </div>
  );

  return (
    <section
      id="scent-bar"
      className="relative bg-[#F6F4F0] border-b border-[#E5E2DC] py-20 md:py-28 overflow-hidden"
    >
      {/* Anchor target for OLFACTORY NOTES link */}
      <div id="olfactory-notes" className="absolute -top-16" aria-hidden="true" />

      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        {/* Header Row + Top-Right Hover Inspector */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#E5E2DC]">
          <div>
            <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#141414]/60 mb-2">
              Apothecary Counter · Intensity Scale
            </p>
            <h2 className="font-serif text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.02] tracking-[-0.02em] text-[#141414]">
              The Scent Bar
            </h2>
          </div>

          {/* Top-right dynamic corner readout on bottle hover */}
          <div className="min-h-[60px] flex items-end justify-start md:justify-end">
            <AnimatePresence mode="wait">
              {focusedPerfume ? (
                <motion.button
                  key="back-btn"
                  type="button"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  onClick={() => onSelectPerfumeId(null)}
                  className="inline-flex items-center gap-2 px-4 py-2 border border-[#141414]/25 hover:border-[#141414] text-[11px] font-medium tracking-[0.14em] uppercase text-[#141414] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5 stroke-[1.5]" />
                  <span>BACK TO SHELF</span>
                </motion.button>
              ) : hoveredPerfume ? (
                <motion.div
                  key={hoveredPerfume.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="text-left md:text-right"
                >
                  <p className="text-[10px] font-medium tracking-[0.16em] uppercase text-[#B89B6A]">
                    {hoveredPerfume.family} · {hoveredPerfume.concentration}
                  </p>
                  <div className="flex items-baseline md:justify-end gap-3 mt-1">
                    <span className="font-serif text-2xl text-[#141414]">
                      {hoveredPerfume.name}
                    </span>
                    <span className="text-[13px] font-medium tabular-nums text-[#141414]/75">
                      From ${hoveredPerfume.sizes['30ml']}
                    </span>
                  </div>
                  <p className="mt-1 font-serif italic text-[14px] text-[#141414]/75 max-w-md md:ml-auto">
                    “{hoveredPerfume.poeticNote}”
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="idle-readout"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-left md:text-right"
                >
                  <p className="text-[10px] font-medium tracking-[0.14em] uppercase text-[#141414]/50">
                    Citrus Mineral → Smoked Oud
                  </p>
                  <p className="font-serif italic text-base text-[#141414]/65 mt-0.5">
                    Select any flacon to inspect its olfactory pyramid
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Main Spatial Shelf + Inline Olfactory Focus Stage */}
        <LayoutGroup id="scent-bar-group">
          <div className="relative min-h-[470px] flex flex-col justify-center pt-10">
            {/* Horizontal Shelf View (Blurs softly when a bottle is focused) */}
            <div
              className={`transition-all duration-500 ${
                focusedPerfume
                  ? 'blur-md opacity-20 pointer-events-none select-none scale-[0.98]'
                  : 'opacity-100'
              }`}
            >
              {/* Intensity Legend */}
              <div className="flex items-center justify-between text-[10px] tracking-[0.16em] uppercase text-[#141414]/45 mb-8">
                <span>01 · Diaphanous Citrus &amp; Salt</span>
                <span className="hidden sm:inline">04 · Botanical &amp; Slate</span>
                <span>08 · Deep Resinous Oud</span>
              </div>

              {/* 8 Bottles Horizontal Apothecary Shelf */}
              <div className="overflow-x-auto pb-4">
                <div className="min-w-[820px] grid grid-cols-8 gap-3 lg:gap-6 items-end px-2 pt-6">
                  {scentBarPerfumes.map((bottle) => {
                    const isHovered = hoveredId === bottle.id;
                    const isDimmed = hoveredId !== null && !isHovered;
                    const scaleFactor = bottle.bottle.heightRatio ?? 1;

                    return (
                      <motion.button
                        key={bottle.id}
                        type="button"
                        layoutId={`scent-bar-bottle-${bottle.id}`}
                        onClick={() => {
                          setCursorLabel(null);
                          onSelectPerfumeId(bottle.id);
                        }}
                        onMouseEnter={() => {
                          setHoveredId(bottle.id);
                          setCursorLabel('SMELL');
                        }}
                        onMouseLeave={() => {
                          setHoveredId(null);
                          setCursorLabel(null);
                        }}
                        animate={{
                          opacity: isDimmed ? 0.28 : 1,
                          y: isHovered ? -14 : 0,
                          scale: isHovered ? 1.09 : 1,
                          rotate: isHovered ? -1.2 : 0,
                        }}
                        transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                        className="group relative flex flex-col items-center focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#141414] cursor-none"
                      >
                        <div
                          className="relative flex items-end justify-center w-full"
                          style={{ height: `${Math.round(176 * scaleFactor)}px` }}
                        >
                          {isHovered && (
                            <motion.div
                              aria-hidden="true"
                              initial={{ opacity: 0, scale: 0.7 }}
                              animate={{ opacity: 1, scale: 1 }}
                              className="absolute inset-x-4 bottom-2 h-24 rounded-full bg-[#B89B6A]/15 blur-xl pointer-events-none"
                            />
                          )}
                          <BottleArtwork
                            perfume={bottle}
                            className="w-24 h-36 lg:w-28 lg:h-40 relative z-10"
                            showShadow={true}
                          />
                        </div>

                        <div className="mt-4 text-center">
                          <p className="font-serif text-lg text-[#141414] leading-none">
                            {bottle.name}
                          </p>
                          <p className="mt-1.5 text-[9px] font-medium tracking-[0.14em] uppercase text-[#141414]/50">
                            {bottle.family.split(' ')[0]}
                          </p>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Architectural Travertine Shelf Line */}
              <div className="relative mt-2">
                <div className="h-[3px] w-full travertine-shelf-line" />
                <div className="h-3 w-full bg-gradient-to-b from-[#141414]/[0.04] to-transparent" />
              </div>

              {/* Animated Shelf Hover Description Band */}
              <div className="min-h-[68px] flex items-center justify-center pt-5">
                <AnimatePresence mode="wait">
                  {hoveredPerfume ? (
                    <motion.div
                      key={`shelf-desc-${hoveredPerfume.id}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className="text-center max-w-2xl px-4"
                    >
                      <p className="font-serif italic text-lg sm:text-xl text-[#141414]">
                        “{hoveredPerfume.poeticNote}”
                      </p>
                      <p className="mt-1 text-[10px] font-medium tracking-[0.16em] uppercase text-[#141414]/55">
                        {hoveredPerfume.keyNotes} · Click bottle to inspect pyramid
                      </p>
                    </motion.div>
                  ) : (
                    <motion.p
                      key="shelf-desc-idle"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-[11px] tracking-[0.14em] uppercase text-[#141414]/45 text-center"
                    >
                      Hover over any apothecary flacon to preview its accord
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Inline Olfactory Focus View Overlay */}
            <AnimatePresence>
              {focusedPerfume && (
                <motion.div
                  key={`focus-${focusedPerfume.id}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 z-20 flex items-center justify-center py-4"
                >
                  <div className="w-full bg-[#F6F4F0]/95 backdrop-blur-md border border-[#E5E2DC] shadow-[0_28px_70px_rgba(20,20,20,0.08)] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                    {/* Left: Scaled-Up Bottle Stage */}
                    <div className="lg:col-span-5 flex flex-col items-center justify-center py-6 bg-[#F2EFEA] border border-[#E5E2DC]">
                      <motion.div
                        ref={focusBottleRef}
                        layoutId={
                          focusedPerfume.onScentBar
                            ? `scent-bar-bottle-${focusedPerfume.id}`
                            : undefined
                        }
                        transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                        className="flex items-center justify-center"
                      >
                        <BottleArtwork
                          perfume={focusedPerfume}
                          className="w-40 h-56 sm:w-48 sm:h-64"
                          showShadow={true}
                        />
                      </motion.div>
                      <p className="mt-4 text-[10px] tracking-[0.16em] uppercase text-[#141414]/55">
                        {focusedPerfume.code} · {focusedPerfume.family}
                      </p>
                    </div>

                    {/* Right: Sleek Olfactory Inspection Panel */}
                    <div className="lg:col-span-7 flex flex-col justify-between gap-6">
                      <div>
                        <div className="flex flex-wrap items-baseline justify-between gap-4">
                          <div>
                            <p
                              className={`text-[10px] font-medium tracking-[0.16em] uppercase ${
                                focusedPerfume.concentration === 'Extrait de Parfum'
                                  ? 'text-[#B89B6A]'
                                  : 'text-[#141414]/60'
                              }`}
                            >
                              {focusedPerfume.concentration}
                            </p>
                            <h3 className="font-serif text-4xl sm:text-5xl text-[#141414] mt-1">
                              {focusedPerfume.name}
                            </h3>
                          </div>

                          <div className="text-right">
                            <span className="font-serif text-3xl text-[#141414] tabular-nums">
                              ${focusedPerfume.sizes[focusSize]}
                            </span>
                            <p className="text-[10px] tracking-[0.14em] uppercase text-[#141414]/50">
                              {focusSize} Flacon
                            </p>
                          </div>
                        </div>

                        <p className="mt-3 font-serif italic text-[17px] leading-relaxed text-[#141414]/80">
                          “{focusedPerfume.poeticNote}”
                        </p>
                      </div>

                      {/* Visual Scent Pyramid: Horizontal Architectural Bars */}
                      <div className="space-y-3.5 pt-2">
                        <p className="text-[10px] font-medium tracking-[0.16em] uppercase text-[#141414]/55">
                          Olfactory Architecture
                        </p>

                        {(
                          [
                            {
                              tier: 'Top Notes',
                              items: focusedPerfume.notes.top,
                              pct: focusedPerfume.pyramidWeight.top,
                              color: 'bg-[#141414]/45',
                            },
                            {
                              tier: 'Heart Notes',
                              items: focusedPerfume.notes.heart,
                              pct: focusedPerfume.pyramidWeight.heart,
                              color: 'bg-[#B89B6A]',
                            },
                            {
                              tier: 'Base Notes',
                              items: focusedPerfume.notes.base,
                              pct: focusedPerfume.pyramidWeight.base,
                              color: 'bg-[#141414]',
                            },
                          ] as const
                        ).map((row) => (
                          <div key={row.tier} className="space-y-1.5">
                            <div className="flex items-baseline justify-between gap-4 text-[11px]">
                              <span className="font-medium tracking-[0.14em] uppercase text-[#141414]/60 shrink-0">
                                {row.tier}
                              </span>
                              <span className="text-[#141414] text-right">
                                {row.items.join(' · ')}
                              </span>
                            </div>
                            <div className="h-[3px] w-full bg-[#E5E2DC] overflow-hidden">
                              <motion.div
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: row.pct / 60 }}
                                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                                style={{ transformOrigin: 'left' }}
                                className={`h-full w-full ${row.color}`}
                              />
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Longevity & Sillage Meter */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 pt-1">
                        {renderDots(focusedPerfume.longevity, 'Longevity')}
                        {renderDots(focusedPerfume.sillage, 'Sillage Trail')}
                      </div>

                      {/* Volume Pills + Actions */}
                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-2">
                        <div className="flex items-center gap-1.5">
                          {SIZES.map((size) => {
                            const active = focusSize === size;
                            return (
                              <button
                                key={size}
                                type="button"
                                onClick={() => setFocusSize(size)}
                                className={`px-4 py-2.5 text-[11px] font-medium tracking-[0.14em] uppercase transition-colors cursor-pointer ${
                                  active
                                    ? 'bg-[#141414] text-[#F6F4F0]'
                                    : 'bg-transparent text-[#141414]/70 border border-[#E5E2DC] hover:border-[#141414]'
                                }`}
                              >
                                {size}
                              </button>
                            );
                          })}
                        </div>

                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => onSelectPerfumeId(null)}
                            className="px-5 py-3 border border-[#E5E2DC] hover:border-[#141414] text-[11px] font-medium tracking-[0.14em] uppercase text-[#141414] transition-colors whitespace-nowrap cursor-pointer"
                          >
                            BACK TO SHELF
                          </button>
                          <button
                            type="button"
                            onClick={handleAddFocused}
                            onMouseEnter={() => setCursorLabel('ADD')}
                            onMouseLeave={() => setCursorLabel(null)}
                            className="px-7 py-3 bg-[#141414] text-[#F6F4F0] text-[11px] font-medium tracking-[0.16em] uppercase hover:bg-[#2C2C2C] transition-colors whitespace-nowrap cursor-pointer"
                          >
                            ADD TO BAG — ${focusedPerfume.sizes[focusSize]}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </LayoutGroup>
      </div>
    </section>
  );
};
