import React, { createContext, useContext, useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'motion/react';

export type CursorLabel = 'SMELL' | 'NEXT' | 'PREV' | 'ADD' | 'INSPECT' | null;

interface CursorContextValue {
  label: CursorLabel;
  setCursorLabel: (label: CursorLabel) => void;
}

const CursorContext = createContext<CursorContextValue>({
  label: null,
  setCursorLabel: () => {},
});

export const useCursor = () => useContext(CursorContext);

export const CursorProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [label, setCursorLabel] = useState<CursorLabel>(null);

  return (
    <CursorContext.Provider value={{ label, setCursorLabel }}>
      {children}
      <CustomCursorOverlay label={label} />
    </CursorContext.Provider>
  );
};

const CustomCursorOverlay: React.FC<{ label: CursorLabel }> = ({ label }) => {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const smoothX = useSpring(mouseX, { stiffness: 520, damping: 38, mass: 0.4 });
  const smoothY = useSpring(mouseY, { stiffness: 520, damping: 38, mass: 0.4 });

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || reducedMotion) {
      return;
    }
    setEnabled(true);

    const handleMove = (e: PointerEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 pointer-events-none z-[80] -translate-x-1/2 -translate-y-1/2"
      style={{ x: smoothX, y: smoothY }}
    >
      <AnimatePresence>
        {visible && label && (
          <motion.div
            key="cursor-pill"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-center w-16 h-16 rounded-full bg-[#F6F4F0]/75 backdrop-blur-md border border-[#141414]/15 shadow-[0_8px_24px_rgba(20,20,20,0.08)]"
          >
            <span className="text-[10px] font-medium tracking-[0.16em] text-[#141414] uppercase">
              {label}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
