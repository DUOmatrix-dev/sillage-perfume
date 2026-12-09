import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, ArrowUpRight } from 'lucide-react';
import { catalogPerfumes, Perfume } from '../data/perfumes';
import { BottleArtwork } from './BottleArtwork';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onInspectPerfume: (perfume: Perfume) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  open,
  onClose,
  onInspectPerfume,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      const t = window.setTimeout(() => inputRef.current?.focus(), 80);
      return () => window.clearTimeout(t);
    } else {
      setQuery('');
    }
  }, [open]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const normalized = query.trim().toLowerCase();
  const matches = catalogPerfumes.filter((p) => {
    if (!normalized) return true;
    const allNotes = [...p.notes.top, ...p.notes.heart, ...p.notes.base].join(' ').toLowerCase();
    return (
      p.name.toLowerCase().includes(normalized) ||
      p.family.toLowerCase().includes(normalized) ||
      p.keyNotes.toLowerCase().includes(normalized) ||
      allNotes.includes(normalized)
    );
  });

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-[#141414]/40 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-[#F6F4F0] border border-[#E5E2DC] shadow-[0_32px_80px_rgba(20,20,20,0.18)] overflow-hidden"
          >
            {/* Search Input Bar */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-[#E5E2DC]">
              <Search className="w-4 h-4 text-[#141414]/55 shrink-0 stroke-[1.5]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by scent, family, or note (e.g. Vetiver, Fig, Oud, Neroli)..."
                className="flex-1 bg-transparent text-[14px] text-[#141414] placeholder:text-[#141414]/45 focus:outline-none"
              />
              <button
                type="button"
                aria-label="Close search"
                onClick={onClose}
                className="p-1.5 text-[#141414]/60 hover:text-[#141414] cursor-pointer"
              >
                <X className="w-4 h-4 stroke-[1.5]" />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-[420px] overflow-y-auto divide-y divide-[#E5E2DC]">
              {matches.length === 0 ? (
                <div className="py-12 text-center">
                  <p className="font-serif text-xl text-[#141414]">No matching compositions</p>
                  <p className="text-[12px] text-[#141414]/55 mt-1">
                    Try searching for Bergamot, Cedar, Clay, or Amber.
                  </p>
                </div>
              ) : (
                matches.map((perfume) => (
                  <button
                    key={perfume.id}
                    type="button"
                    onClick={() => {
                      onInspectPerfume(perfume);
                      onClose();
                    }}
                    className="w-full px-5 py-3.5 flex items-center justify-between gap-4 hover:bg-[#F2EFEA] transition-colors text-left cursor-pointer group"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="w-11 h-14 flex items-center justify-center shrink-0">
                        <BottleArtwork
                          perfume={perfume}
                          className="w-9 h-12"
                          showShadow={false}
                          compact={true}
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-baseline gap-2.5">
                          <span className="font-serif text-xl text-[#141414]">
                            {perfume.name}
                          </span>
                          <span className="text-[10px] font-medium tracking-[0.14em] uppercase text-[#141414]/50">
                            {perfume.family}
                          </span>
                        </div>
                        <p className="text-[12px] text-[#141414]/65 truncate mt-0.5">
                          {perfume.keyNotes}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-[12px] font-medium tabular-nums text-[#141414]/75">
                        From ${perfume.sizes['30ml']}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#141414]/40 group-hover:text-[#141414] transition-colors" />
                    </div>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
