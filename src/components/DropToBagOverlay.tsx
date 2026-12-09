import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Perfume } from '../data/perfumes';
import { BottleArtwork } from './BottleArtwork';

export interface FlyingDropItem {
  uid: string;
  perfume: Perfume;
  startX: number;
  startY: number;
  startWidth: number;
  startHeight: number;
  delay: number;
  duration: number;
  spreadIndex: number;
  batchTotal: number;
}

interface DropToBagOverlayProps {
  bagVisible: boolean;
  flyingItems: FlyingDropItem[];
  bagCount: number;
  onItemLanded: (uid: string) => void;
}

export const DropToBagOverlay: React.FC<DropToBagOverlayProps> = ({
  bagVisible,
  flyingItems,
  bagCount,
  onItemLanded,
}) => {
  const [impactPulse, setImpactPulse] = useState(0);

  // Trigger a crisp bag compression bounce whenever a bottle reaches the bag mouth
  const handleLand = (uid: string) => {
    setImpactPulse((p) => p + 1);
    onItemLanded(uid);
  };

  useEffect(() => {
    if (!bagVisible) {
      setImpactPulse(0);
    }
  }, [bagVisible]);

  const viewportCenterX = typeof window !== 'undefined' ? window.innerWidth / 2 : 720;
  const viewportHeight = typeof window !== 'undefined' ? window.innerHeight : 820;

  // Bag sits at bottom-6 (24px from bottom), total height ~188px.
  // Its opening mouth sits around viewportHeight - 178px, interior pocket around viewportHeight - 104px.
  const bagMouthY = viewportHeight - 178;
  const bagInteriorY = viewportHeight - 104;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[70] overflow-hidden"
    >
      {/* LAYER 1 (z-70): Bag Back Interior + Back Cord Handle */}
      <AnimatePresence>
        {bagVisible && (
          <motion.div
            key="drop-bag-back"
            initial={{ y: 240, opacity: 0 }}
            animate={{
              y: 0,
              opacity: 1,
              scaleY: impactPulse > 0 ? [1, 0.91, 1.02, 1] : 1,
              scaleX: impactPulse > 0 ? [1, 1.06, 0.99, 1] : 1,
            }}
            exit={{ y: 240, opacity: 0 }}
            transition={{
              y: { type: 'spring', stiffness: 440, damping: 30 },
              scaleY: { duration: 0.34, times: [0, 0.35, 0.7, 1], ease: [0.16, 1, 0.3, 1] },
              scaleX: { duration: 0.34, times: [0, 0.35, 0.7, 1], ease: [0.16, 1, 0.3, 1] },
              opacity: { duration: 0.16 },
            }}
            style={{ transformOrigin: 'bottom center' }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[70] flex flex-col items-center"
          >
            <svg width="168" height="188" viewBox="0 0 168 188" className="overflow-visible">
              {/* Back woven cord handle */}
              <path
                d="M60,46 C60,14 108,14 108,46"
                fill="none"
                stroke="#2C2C2C"
                strokeWidth="3"
                strokeLinecap="round"
              />
              {/* Dark interior cavity of the boutique bag */}
              <polygon
                points="24,46 144,46 140,84 28,84"
                fill="#1E1D1B"
              />
              {/* Interior paper rim bevel */}
              <polygon
                points="24,46 144,46 138,54 30,54"
                fill="#35322F"
              />
            </svg>
          </motion.div>
        )}
      </AnimatePresence>

      {/* LAYER 2 (z-71): Flying Product Clones — Individual Lift -> Meet Above Bag -> Drop Together */}
      {flyingItems.map((item) => {
        const cloneW = Math.min(Math.max(item.startWidth, 70), 96);
        const cloneH = Math.min(Math.max(item.startHeight, 98), 134);

        // Exact origin on the product card / shelf
        const originLeft = item.startX - cloneW / 2;
        const originTop = item.startY - cloneH / 2;
        const liftTop = Math.max(48, originTop - 56);
        const stepX = originLeft + (viewportCenterX - cloneW / 2 - originLeft) * 0.3;

        // Meeting point directly above the bag opening where all bottles gather side-by-side
        const horizontalSpacing = 34;
        const offsetFromCenter =
          (item.spreadIndex - (item.batchTotal - 1) / 2) * horizontalSpacing;
        const alignedLeft = viewportCenterX + offsetFromCenter - cloneW / 2;
        const meetingTop = Math.max(88, bagMouthY - 210);

        const mouthTop = bagMouthY - cloneH * 0.45;
        const insideTop = bagInteriorY - cloneH * 0.42;

        return (
          <motion.div
            key={item.uid}
            initial={{
              x: originLeft,
              y: originTop,
              scale: 1,
              opacity: 1,
            }}
            animate={{
              x: [originLeft, stepX, alignedLeft, alignedLeft, alignedLeft, alignedLeft],
              y: [originTop, liftTop, meetingTop, meetingTop, mouthTop, insideTop],
              scale: [1, 1.08, 0.96, 0.96, 0.84, 0.58],
              opacity: [1, 1, 1, 1, 1, 0],
            }}
            transition={{
              duration: item.duration || 1.55,
              delay: 0.12 + item.delay,
              times: [0, 0.2, 0.5, 0.62, 0.86, 1],
              ease: 'easeInOut',
            }}
            onAnimationComplete={() => handleLand(item.uid)}
            style={{ width: cloneW, height: cloneH }}
            className="fixed top-0 left-0 z-[71] will-change-transform drop-shadow-[0_14px_22px_rgba(20,20,20,0.22)]"
          >
            <BottleArtwork
              perfume={item.perfume}
              className="w-full h-full"
              showShadow={false}
              compact={true}
            />
          </motion.div>
        );
      })}

      {/* LAYER 3 (z-72): Bag Front Body + Front Handle + Live Counter */}
      <AnimatePresence>
        {bagVisible && (
          <motion.div
            key="drop-bag-front"
            initial={{ y: 240, opacity: 0 }}
            animate={{
              y: 0,
              opacity: 1,
              scaleY: impactPulse > 0 ? [1, 0.91, 1.02, 1] : 1,
              scaleX: impactPulse > 0 ? [1, 1.06, 0.99, 1] : 1,
            }}
            exit={{ y: 240, opacity: 0 }}
            transition={{
              y: { type: 'spring', stiffness: 440, damping: 30 },
              scaleY: { duration: 0.34, times: [0, 0.35, 0.7, 1], ease: [0.16, 1, 0.3, 1] },
              scaleX: { duration: 0.34, times: [0, 0.35, 0.7, 1], ease: [0.16, 1, 0.3, 1] },
              opacity: { duration: 0.16 },
            }}
            style={{ transformOrigin: 'bottom center' }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[72] flex flex-col items-center"
          >
            <svg
              width="168"
              height="188"
              viewBox="0 0 168 188"
              className="drop-shadow-[0_24px_40px_rgba(20,20,20,0.24)] overflow-visible"
            >
              {/* Front rigid alabaster paper face — starts slightly below the interior opening so bottles drop behind it */}
              <polygon
                points="22,52 146,52 152,178 16,178"
                fill="#F6F4F0"
                stroke="#D6D1C7"
                strokeWidth="1"
              />

              {/* Subtle side gussets */}
              <polygon points="16,178 22,52 28,52 23,178" fill="#EAE6DE" opacity="0.7" />
              <polygon points="152,178 146,52 140,52 145,178" fill="#E2DDD3" opacity="0.75" />

              {/* Top fold crease */}
              <line x1="22" y1="64" x2="146" y2="64" stroke="#E5E2DC" strokeWidth="1" />

              {/* Front woven charcoal cord handle */}
              <path
                d="M58,56 C58,20 110,20 110,56"
                fill="none"
                stroke="#141414"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Handle eyelets */}
              <circle cx="58" cy="57" r="2.2" fill="#141414" />
              <circle cx="110" cy="57" r="2.2" fill="#141414" />

              {/* Minimalist house wordmark */}
              <text
                x="84"
                y="112"
                textAnchor="middle"
                fill="#141414"
                fontFamily="'Plus Jakarta Sans', sans-serif"
                fontSize="11"
                fontWeight="500"
                letterSpacing="0.28em"
              >
                SILLAGE
              </text>
              <text
                x="84"
                y="128"
                textAnchor="middle"
                fill="#141414"
                opacity="0.5"
                fontFamily="'Cormorant Garamond', Georgia, serif"
                fontStyle="italic"
                fontSize="9.5"
              >
                Atelier
              </text>

              {/* Live bag count mark */}
              <text
                x="84"
                y="156"
                textAnchor="middle"
                fill="#B89B6A"
                fontFamily="'Plus Jakarta Sans', sans-serif"
                fontSize="8.5"
                fontWeight="600"
                letterSpacing="0.18em"
              >
                BAG ({bagCount})
              </text>
            </svg>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
