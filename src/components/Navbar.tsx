import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Search } from 'lucide-react';

interface NavbarProps {
  bagCount: number;
  bagPulseKey: number;
  onOpenSearch: () => void;
  onOpenBag: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  bagCount,
  bagPulseKey,
  onOpenSearch,
  onOpenBag,
}) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#F6F4F0]/90 backdrop-blur-md border-b border-[#E5E2DC]'
          : 'bg-[#F6F4F0]/70 backdrop-blur-sm border-b border-[#E5E2DC]/60'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#top"
          className="text-sm font-medium tracking-[0.26em] text-[#141414] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#141414]"
        >
          SILLAGE
        </a>

        {/* Zone 2: Navigation Links */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-8 text-[11px] font-medium tracking-[0.14em] text-[#141414]/75 uppercase"
        >
          <a
            href="#wardrobes"
            className="hover:text-[#141414] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#141414]"
          >
            WARDROBES
          </a>
          <a
            href="#scent-bar"
            className="hover:text-[#141414] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#141414]"
          >
            THE SCENT BAR
          </a>
          <a
            href="#olfactory-notes"
            className="hover:text-[#141414] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#141414]"
          >
            OLFACTORY NOTES
          </a>
          <a
            href="#discovery-set"
            className="hover:text-[#141414] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#141414]"
          >
            DISCOVERY SET
          </a>
        </nav>

        {/* Zone 3: Search & Bag Action */}
        <div className="flex items-center gap-6 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.14em] uppercase text-[#141414]/80 hover:text-[#141414] transition-colors whitespace-nowrap shrink-0 py-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#141414]"
          >
            <Search className="w-3.5 h-3.5 stroke-[1.5]" />
            <span>SEARCH</span>
          </button>

          <motion.button
            key={bagPulseKey}
            type="button"
            onClick={onOpenBag}
            initial={bagPulseKey > 0 ? { scale: 1.12 } : false}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 460, damping: 22 }}
            className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.14em] uppercase text-[#141414] whitespace-nowrap shrink-0 py-1.5 px-3 border border-[#141414]/20 hover:border-[#141414] bg-[#F6F4F0] transition-colors tabular-nums cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#141414]"
          >
            <span>BAG ({bagCount})</span>
          </motion.button>
        </div>
      </div>
    </header>
  );
};
