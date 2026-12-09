import React, { useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { catalogPerfumes, DISCOVERY_KIT_IMAGE, Perfume } from '../data/perfumes';
import { useCursor } from './CustomCursor';

interface DiscoveryAndFooterProps {
  onAddDiscoveryKit: (selectedScents: Perfume[], sourceRect: DOMRect) => void;
}

export const DiscoveryAndFooter: React.FC<DiscoveryAndFooterProps> = ({
  onAddDiscoveryKit,
}) => {
  const [selectedIds, setSelectedIds] = useState<string[]>(['aegist', 'silt', 'arcadia']);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const kitImageRef = React.useRef<HTMLDivElement | null>(null);
  const { setCursorLabel } = useCursor();

  const toggleScent = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((item) => item !== id) : prev;
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  };

  const selectedPerfumes = selectedIds
    .map((id) => catalogPerfumes.find((p) => p.id === id))
    .filter((p): p is Perfume => Boolean(p));

  const handleAddKit = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (selectedPerfumes.length !== 3) return;
    const rect =
      kitImageRef.current?.getBoundingClientRect() ??
      event.currentTarget.getBoundingClientRect();
    onAddDiscoveryKit(selectedPerfumes, rect);
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <>
      {/* Discovery Sample Kit Editorial Callout */}
      <section
        id="discovery-set"
        className="bg-[#F2EFEA] border-b border-[#E5E2DC] py-20 md:py-24"
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Studio Photograph */}
          <div className="lg:col-span-6">
            <div
              ref={kitImageRef}
              className="aspect-[4/3] w-full overflow-hidden border border-[#E5E2DC] bg-[#EAE6DE] shadow-[0_18px_46px_rgba(20,20,20,0.06)]"
            >
              <img
                src={DISCOVERY_KIT_IMAGE}
                alt="SILLAGE 3 x 5ml custom linen discovery box with glass atomizer vials"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right Customizer & CTA */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div>
              <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#B89B6A]">
                At-Home Olfactory Trial
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.6vw,3rem)] leading-[1.06] tracking-[-0.015em] text-[#141414] mt-2 text-balance">
                3 × 5ml Custom Discovery Sample Kit
              </h2>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#141414]/75 max-w-xl">
                Select any three house compositions to test across skin chemistry and morning-to-evening wear. Redeemable in full toward any 50ml or 100ml flacon within 60 days.
              </p>
            </div>

            {/* Select 3 Scents */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-medium tracking-[0.14em] uppercase text-[#141414]/60">
                  Compose Your Trio
                </span>
                <span className="text-[11px] font-mono tabular-nums text-[#141414]">
                  {selectedIds.length} / 3 Selected
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {catalogPerfumes.map((scent) => {
                  const isSelected = selectedIds.includes(scent.id);
                  return (
                    <button
                      key={scent.id}
                      type="button"
                      onClick={() => toggleScent(scent.id)}
                      className={`px-3 py-2.5 text-left border transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                        isSelected
                          ? 'bg-[#141414] text-[#F6F4F0] border-[#141414]'
                          : 'bg-[#F6F4F0] text-[#141414] border-[#E5E2DC] hover:border-[#141414]/45'
                      }`}
                    >
                      <span className="font-serif text-base truncate">{scent.name}</span>
                      {isSelected && <Check className="w-3.5 h-3.5 shrink-0 stroke-[1.75]" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-[#E5E2DC]">
              <div>
                <span className="font-serif text-2xl text-[#141414] tabular-nums">$65</span>
                <p className="text-[11px] text-[#141414]/60 mt-0.5">
                  Includes $65 full-bottle credit voucher
                </p>
              </div>

              <button
                type="button"
                disabled={selectedPerfumes.length !== 3}
                onClick={handleAddKit}
                onMouseEnter={() => setCursorLabel('ADD')}
                onMouseLeave={() => setCursorLabel(null)}
                className="px-7 py-3.5 bg-[#141414] text-[#F6F4F0] text-[11px] font-medium tracking-[0.16em] uppercase hover:bg-[#2C2C2C] disabled:opacity-40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                ADD CUSTOM DISCOVERY SET
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Minimalist 3-Column Architectural Footer */}
      <footer className="bg-[#F6F4F0] text-[#141414] pt-16 pb-12">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-14 border-b border-[#E5E2DC]">
            {/* Column 1: Client Service */}
            <div>
              <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#141414]/55 mb-5">
                Client Service
              </p>
              <ul className="space-y-2.5 text-[14px] text-[#141414]/80">
                <li>
                  <a href="#wardrobes" className="hover:text-[#141414] transition-colors">
                    Layering Consultations
                  </a>
                </li>
                <li>
                  <a href="#discovery-set" className="hover:text-[#141414] transition-colors">
                    Sample Credit &amp; Refill Program
                  </a>
                </li>
                <li>
                  <a href="#scent-bar" className="hover:text-[#141414] transition-colors">
                    Shipping &amp; Returns
                  </a>
                </li>
                <li>
                  <a href="mailto:concierge@sillage-atelier.com" className="hover:text-[#141414] transition-colors">
                    concierge@sillage-atelier.com
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 2: Boutiques & Stockists */}
            <div>
              <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#141414]/55 mb-5">
                Boutiques &amp; Stockists
              </p>
              <div className="space-y-4 text-[14px] text-[#141414]/80">
                <div>
                  <p className="font-medium text-[#141414]">Paris · Le Marais</p>
                  <p className="text-[#141414]/65 text-[13px]">18 Rue des Francs-Bourgeois</p>
                </div>
                <div>
                  <p className="font-medium text-[#141414]">New York · SoHo</p>
                  <p className="text-[#141414]/65 text-[13px]">114 Mercer Street</p>
                </div>
                <div>
                  <p className="font-medium text-[#141414]">Kyoto · Nakagyo</p>
                  <p className="text-[#141414]/65 text-[13px]">ShinPuhKan Courtyard, Karasuma</p>
                </div>
              </div>
            </div>

            {/* Column 3: Newsletter */}
            <div>
              <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#141414]/55 mb-5">
                Newsletter
              </p>
              <p className="text-[14px] leading-relaxed text-[#141414]/75 mb-4">
                Seasonal harvest dispatches, private maceration releases, and salon appointments.
              </p>

              {subscribed ? (
                <div className="border border-[#141414]/20 bg-[#F2EFEA] px-4 py-3 text-[12px] tracking-[0.04em] text-[#141414]">
                  Thank you. Your address is registered for seasonal dispatches.
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex items-stretch">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Email address"
                    className="flex-1 min-w-0 bg-transparent border border-[#E5E2DC] px-3.5 py-2.5 text-[13px] text-[#141414] placeholder:text-[#141414]/45 focus:outline-none focus:border-[#141414]"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to newsletter"
                    className="px-4 bg-[#141414] text-[#F6F4F0] hover:bg-[#2C2C2C] transition-colors flex items-center justify-center cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4 stroke-[1.5]" />
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] tracking-[0.14em] uppercase text-[#141414]/50">
            <span>SILLAGE · BOTANICAL &amp; MINERAL PERFUMERY</span>
            <span>© {new Date().getFullYear()} SILLAGE ATELIER</span>
          </div>
        </div>
      </footer>
    </>
  );
};
