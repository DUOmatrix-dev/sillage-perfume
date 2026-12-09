import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Minus, Plus, Trash2, ArrowRight, Check } from 'lucide-react';
import { Perfume, PerfumeSize } from '../data/perfumes';
import { BottleArtwork } from './BottleArtwork';

export interface CartItem {
  key: string;
  type: 'perfume' | 'discovery-kit';
  perfume: Perfume;
  size: PerfumeSize | '3 × 5ml';
  title: string;
  subtitle: string;
  unitPrice: number;
  quantity: number;
}

interface BagDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearBag: () => void;
}

export const BagDrawer: React.FC<BagDrawerProps> = ({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearBag,
}) => {
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState<string | null>(null);
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const freeShippingThreshold = 200;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const orderCode = `SLG-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderConfirmed(orderCode);
    onClearBag();
    setCheckoutOpen(false);
  };

  const handleClose = () => {
    setOrderConfirmed(null);
    setCheckoutOpen(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Scrim */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-50 bg-[#141414]/35 backdrop-blur-[2px]"
          />

          {/* Slide-over Drawer */}
          <motion.aside
            aria-label="Shopping Bag"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 340, damping: 34 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-[440px] bg-[#F6F4F0] border-l border-[#E5E2DC] flex flex-col justify-between shadow-[-24px_0_60px_rgba(20,20,20,0.12)]"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#E5E2DC] flex items-center justify-between">
              <div>
                <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#141414]">
                  Shopping Bag
                </p>
                <p className="text-[11px] text-[#141414]/55 mt-0.5 tabular-nums">
                  {items.reduce((acc, i) => acc + i.quantity, 0)} items selected
                </p>
              </div>
              <button
                type="button"
                aria-label="Close bag"
                onClick={handleClose}
                className="w-9 h-9 flex items-center justify-center border border-[#E5E2DC] hover:border-[#141414] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4 stroke-[1.5]" />
              </button>
            </div>

            {/* Complimentary Courier Progress */}
            {items.length > 0 && !orderConfirmed && (
              <div className="px-6 py-3 bg-[#F2EFEA] border-b border-[#E5E2DC]">
                <div className="flex items-center justify-between text-[11px] text-[#141414]/75 mb-1.5">
                  <span>
                    {remainingForFreeShipping === 0
                      ? 'Complimentary climate-controlled courier unlocked'
                      : `Add $${remainingForFreeShipping} more for complimentary courier`}
                  </span>
                </div>
                <div className="h-[2px] w-full bg-[#E5E2DC]">
                  <div
                    className="h-full bg-[#141414] transition-all duration-300"
                    style={{
                      width: `${Math.min(100, (subtotal / freeShippingThreshold) * 100)}%`,
                    }}
                  />
                </div>
              </div>
            )}

            {/* Main Content */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {orderConfirmed ? (
                <div className="h-full flex flex-col items-start justify-center py-8 space-y-5">
                  <div className="w-10 h-10 flex items-center justify-center bg-[#141414] text-[#F6F4F0]">
                    <Check className="w-5 h-5 stroke-[1.5]" />
                  </div>
                  <div>
                    <p className="text-[10px] font-medium tracking-[0.16em] uppercase text-[#B89B6A]">
                      Order Dispatched to Atelier
                    </p>
                    <h3 className="font-serif text-3xl text-[#141414] mt-1">
                      Order #{orderConfirmed} Confirmed
                    </h3>
                    <p className="text-[14px] leading-relaxed text-[#141414]/75 mt-2">
                      Thank you{customerName ? `, ${customerName}` : ''}. Your flacons are being hand-filled and sealed in linen packaging for dispatch within 24 hours.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="px-6 py-3 bg-[#141414] text-[#F6F4F0] text-[11px] font-medium tracking-[0.16em] uppercase cursor-pointer"
                  >
                    RETURN TO ATELIER
                  </button>
                </div>
              ) : items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <p className="font-serif text-2xl text-[#141414]">
                    Your carrier bag is empty
                  </p>
                  <p className="mt-2 text-[13px] text-[#141414]/60 max-w-xs">
                    Explore the curated 3-bottle wardrobes or inspect individual accords on The Scent Bar.
                  </p>
                </div>
              ) : checkoutOpen ? (
                <form id="sillage-checkout-form" onSubmit={handlePlaceOrder} className="space-y-4">
                  <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#141414]/60">
                    Dispatch Details
                  </p>
                  <div>
                    <label
                      htmlFor="checkout-name"
                      className="block text-[10px] tracking-[0.14em] uppercase text-[#141414]/65 mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Claire Beaumont"
                      className="w-full bg-transparent border border-[#E5E2DC] px-3.5 py-2.5 text-[13px] focus:outline-none focus:border-[#141414]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="checkout-email"
                      className="block text-[10px] tracking-[0.14em] uppercase text-[#141414]/65 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="checkout-email"
                      type="email"
                      required
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="claire@atelier.com"
                      className="w-full bg-transparent border border-[#E5E2DC] px-3.5 py-2.5 text-[13px] focus:outline-none focus:border-[#141414]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="checkout-address"
                      className="block text-[10px] tracking-[0.14em] uppercase text-[#141414]/65 mb-1.5"
                    >
                      Delivery Address
                    </label>
                    <textarea
                      id="checkout-address"
                      required
                      rows={3}
                      value={shippingAddress}
                      onChange={(e) => setShippingAddress(e.target.value)}
                      placeholder="Street, City, Postal Code"
                      className="w-full bg-transparent border border-[#E5E2DC] px-3.5 py-2.5 text-[13px] focus:outline-none focus:border-[#141414]"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setCheckoutOpen(false)}
                    className="text-[11px] underline text-[#141414]/65 hover:text-[#141414] cursor-pointer"
                  >
                    Back to bag items
                  </button>
                </form>
              ) : (
                <div className="divide-y divide-[#E5E2DC]">
                  {items.map((item) => (
                    <div key={item.key} className="py-5 first:pt-0 flex items-center gap-4">
                      <div className="w-16 h-20 bg-[#F2EFEA] border border-[#E5E2DC] flex items-center justify-center shrink-0 p-1">
                        <BottleArtwork
                          perfume={item.perfume}
                          className="w-12 h-16"
                          showShadow={false}
                          compact={true}
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline justify-between gap-2">
                          <h4 className="font-serif text-xl text-[#141414] truncate">
                            {item.title}
                          </h4>
                          <span className="text-[13px] font-medium tabular-nums text-[#141414] shrink-0">
                            ${item.unitPrice * item.quantity}
                          </span>
                        </div>
                        <p className="text-[10px] tracking-[0.12em] uppercase text-[#141414]/55 mt-0.5 truncate">
                          {item.size} · {item.subtitle}
                        </p>

                        <div className="flex items-center justify-between mt-3">
                          <div className="inline-flex items-center border border-[#E5E2DC]">
                            <button
                              type="button"
                              aria-label={`Decrease ${item.title} quantity`}
                              onClick={() => onUpdateQty(item.key, -1)}
                              className="w-7 h-7 flex items-center justify-center text-[#141414]/70 hover:text-[#141414] cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-7 text-center text-[11px] font-medium tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              aria-label={`Increase ${item.title} quantity`}
                              onClick={() => onUpdateQty(item.key, 1)}
                              className="w-7 h-7 flex items-center justify-center text-[#141414]/70 hover:text-[#141414] cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <button
                            type="button"
                            aria-label={`Remove ${item.title}`}
                            onClick={() => onRemoveItem(item.key)}
                            className="text-[#141414]/45 hover:text-[#141414] transition-colors p-1 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5 stroke-[1.5]" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer Actions */}
            {items.length > 0 && !orderConfirmed && (
              <div className="p-6 border-t border-[#E5E2DC] bg-[#F2EFEA] space-y-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#141414]/65">
                    Subtotal
                  </span>
                  <span className="font-serif text-2xl text-[#141414] tabular-nums">
                    ${subtotal}
                  </span>
                </div>

                {checkoutOpen ? (
                  <button
                    type="submit"
                    form="sillage-checkout-form"
                    className="w-full py-3.5 bg-[#141414] text-[#F6F4F0] text-[11px] font-medium tracking-[0.16em] uppercase hover:bg-[#2C2C2C] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>CONFIRM DISPATCH — ${subtotal}</span>
                    <ArrowRight className="w-3.5 h-3.5 stroke-[1.5]" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setCheckoutOpen(true)}
                    className="w-full py-3.5 bg-[#141414] text-[#F6F4F0] text-[11px] font-medium tracking-[0.16em] uppercase hover:bg-[#2C2C2C] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>PROCEED TO CHECKOUT</span>
                    <ArrowRight className="w-3.5 h-3.5 stroke-[1.5]" />
                  </button>
                )}
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
