import React, { useCallback, useEffect, useRef, useState } from 'react';
import { CursorProvider } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { DropItemPayload, WardrobeSplitStage } from './components/WardrobeSplitStage';
import { ScentBar } from './components/ScentBar';
import { DiscoveryAndFooter } from './components/DiscoveryAndFooter';
import { DropToBagOverlay, FlyingDropItem } from './components/DropToBagOverlay';
import { BagDrawer, CartItem } from './components/BagDrawer';
import { SearchModal } from './components/SearchModal';
import { catalogPerfumes, Perfume } from './data/perfumes';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [bagPulseKey, setBagPulseKey] = useState(0);
  const [focusedPerfumeId, setFocusedPerfumeId] = useState<string | null>(null);

  const [bagOverlayVisible, setBagOverlayVisible] = useState(false);
  const [flyingItems, setFlyingItems] = useState<FlyingDropItem[]>([]);
  const pendingItemsRef = useRef<Record<string, CartItem>>({});
  const hideBagTimerRef = useRef<number | null>(null);

  const bagCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const scheduleBagHide = useCallback(() => {
    if (hideBagTimerRef.current) {
      window.clearTimeout(hideBagTimerRef.current);
    }
    hideBagTimerRef.current = window.setTimeout(() => {
      setBagOverlayVisible(false);
    }, 900);
  }, []);

  useEffect(() => {
    return () => {
      if (hideBagTimerRef.current) {
        window.clearTimeout(hideBagTimerRef.current);
      }
    };
  }, []);

  const enqueueCartAddition = useCallback(
    (
      newItems: CartItem[],
      dropOrigins: {
        perfume: Perfume;
        startX: number;
        startY: number;
        startWidth: number;
        startHeight: number;
      }[],
    ) => {
      const reducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (reducedMotion) {
        setCart((prev) => mergeCartItems(prev, newItems));
        setBagPulseKey((k) => k + 1);
        return;
      }

      if (hideBagTimerRef.current) {
        window.clearTimeout(hideBagTimerRef.current);
        hideBagTimerRef.current = null;
      }

      setBagOverlayVisible(true);

      const batchStamp = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const batchTotal = dropOrigins.length;
      const newFlying: FlyingDropItem[] = dropOrigins.map((origin, idx) => {
        const uid = `${batchStamp}-${idx}`;
        const matchingItem = newItems[idx] ?? newItems[0];
        if (matchingItem && (idx < newItems.length || newItems.length === 1)) {
          // Only attach cart item to the first drop when multiple vials represent 1 discovery kit
          if (idx === 0 || newItems.length > 1) {
            pendingItemsRef.current[uid] = matchingItem;
          }
        }
        return {
          uid,
          perfume: origin.perfume,
          startX: origin.startX,
          startY: origin.startY,
          startWidth: origin.startWidth,
          startHeight: origin.startHeight,
          delay: 0,
          duration: 1.55,
          spreadIndex: idx,
          batchTotal,
        };
      });

      setFlyingItems((prev) => [...prev, ...newFlying]);
    },
    [],
  );

  const handleItemLanded = useCallback(
    (uid: string) => {
      const itemToCommit = pendingItemsRef.current[uid];
      if (itemToCommit) {
        delete pendingItemsRef.current[uid];
        setCart((prev) => mergeCartItems(prev, [itemToCommit]));
        setBagPulseKey((k) => k + 1);
      }

      setFlyingItems((prev) => {
        const remaining = prev.filter((item) => item.uid !== uid);
        if (remaining.length === 0) {
          scheduleBagHide();
        }
        return remaining;
      });
    },
    [scheduleBagHide],
  );

  const handleAddItems = useCallback(
    (payloads: DropItemPayload[]) => {
      const cartItems: CartItem[] = payloads.map((p) => ({
        key: `${p.perfume.id}-${p.size}`,
        type: 'perfume',
        perfume: p.perfume,
        size: p.size,
        title: p.perfume.name,
        subtitle: p.perfume.concentration,
        unitPrice: p.perfume.sizes[p.size],
        quantity: p.quantity,
      }));

      const dropOrigins = payloads.map((p) => {
        const rect = p.sourceRect;
        return {
          perfume: p.perfume,
          startX: rect ? rect.left + rect.width / 2 : window.innerWidth / 2,
          startY: rect ? rect.top + rect.height / 2 : window.innerHeight / 2,
          startWidth: rect ? Math.min(rect.width, 108) : 84,
          startHeight: rect ? Math.min(rect.height, 144) : 118,
        };
      });

      enqueueCartAddition(cartItems, dropOrigins);
    },
    [enqueueCartAddition],
  );

  const handleAddDiscoveryKit = useCallback(
    (selectedScents: Perfume[], sourceRect: DOMRect) => {
      const names = selectedScents.map((s) => s.name).join(' · ');
      const kitKey = `discovery-${selectedScents.map((s) => s.id).join('-')}`;
      const representative = selectedScents[0] ?? catalogPerfumes[0];

      const kitItem: CartItem = {
        key: kitKey,
        type: 'discovery-kit',
        perfume: representative,
        size: '3 × 5ml',
        title: 'Custom Discovery Set',
        subtitle: names,
        unitPrice: 65,
        quantity: 1,
      };

      const dropOrigins = selectedScents.map((scent, idx) => ({
        perfume: scent,
        startX: sourceRect.left + sourceRect.width * (0.38 + idx * 0.12),
        startY: sourceRect.top + sourceRect.height * 0.5,
        startWidth: 68,
        startHeight: 96,
      }));

      enqueueCartAddition([kitItem], dropOrigins);
    },
    [enqueueCartAddition],
  );

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handleInspectFromSearch = (perfume: Perfume) => {
    setFocusedPerfumeId(perfume.id);
    const el = document.getElementById('scent-bar');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <CursorProvider>
      <div className="min-h-screen bg-[#F6F4F0] text-[#141414]">
        <Navbar
          bagCount={bagCount}
          bagPulseKey={bagPulseKey}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenBag={() => setBagOpen(true)}
        />

        <main>
          <Hero />
          <WardrobeSplitStage onAddItems={handleAddItems} />
          <ScentBar
            focusedPerfumeId={focusedPerfumeId}
            onSelectPerfumeId={setFocusedPerfumeId}
            onAddItems={handleAddItems}
          />
          <DiscoveryAndFooter onAddDiscoveryKit={handleAddDiscoveryKit} />
        </main>

        <DropToBagOverlay
          bagVisible={bagOverlayVisible}
          flyingItems={flyingItems}
          bagCount={bagCount}
          onItemLanded={handleItemLanded}
        />

        <BagDrawer
          open={bagOpen}
          items={cart}
          onClose={() => setBagOpen(false)}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onClearBag={() => setCart([])}
        />

        <SearchModal
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
          onInspectPerfume={handleInspectFromSearch}
        />
      </div>
    </CursorProvider>
  );
}

function mergeCartItems(existing: CartItem[], incoming: CartItem[]): CartItem[] {
  const next = [...existing];
  for (const item of incoming) {
    const idx = next.findIndex((x) => x.key === item.key);
    if (idx >= 0) {
      next[idx] = {
        ...next[idx],
        quantity: next[idx].quantity + item.quantity,
      };
    } else {
      next.push(item);
    }
  }
  return next;
}
