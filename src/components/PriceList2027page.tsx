import React, { useState, memo } from "react";
import { motion } from "motion/react";
import { ArrowLeft, Download, Phone, ArrowRight } from "lucide-react";
import { PageBreadcrumbs } from "./PageBreadcrumbs";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { PRICE_LIST_2027_PDF_URL } from "../data/priceList2027Data";
import {
  AdiKailashPriceChart2027,
  CharDhamRateTable2027,
  DarmaValleyPriceChart2027,
  KailashPriceChart2027,
} from "./PriceList2027Sections";

interface PriceList2027PageProps {
  onBack: () => void;
  onOpenInquiry?: (summary?: string) => void;
  onSelectDestination?: (slug: string) => void;
}

type SectionTab = "all" | "adi-kailash" | "darma-valley" | "kailash-mansarovar" | "chardham";

const HERO_STRIPS = [
  { src: "/images/destinations/adi-kailash4.webp", alt: "Adi Kailash snow peaks" },
  { src: "/images/kailash/hero-kailash-cover.webp", alt: "Mount Kailash sacred peak" },
  { src: "/images/chardham/kedarnath.webp", alt: "Kedarnath Temple Garhwal" },
  { src: "/images/chardham/badrinath.webp", alt: "Badrinath Temple facade" },
];

const TABS: { id: SectionTab; label: string }[] = [
  { id: "all", label: "All 4 Price Lists" },
  { id: "adi-kailash", label: "Adi Kailash" },
  { id: "darma-valley", label: "Darma Valley" },
  { id: "kailash-mansarovar", label: "Kailash Mansarovar" },
  { id: "chardham", label: "Char Dham" },
];

export const PriceList2027Page: React.FC<PriceList2027PageProps> = memo(
  ({ onBack, onOpenInquiry, onSelectDestination }) => {
    const [activeTab, setActiveTab] = useState<SectionTab>("all");

    const handleSelectRate = (summary: string) => {
      if (onOpenInquiry) {
        onOpenInquiry(summary);
      } else {
        window.open(
          `https://wa.me/917248285767?text=${encodeURIComponent(
            `Namaste GoTrek Team, I would like to book / confirm availability for: ${summary}`
          )}`,
          "_blank"
        );
      }
    };

    const showAdi = activeTab === "all" || activeTab === "adi-kailash";
    const showDarma = activeTab === "all" || activeTab === "darma-valley";
    const showKailash = activeTab === "all" || activeTab === "kailash-mansarovar";
    const showCharDham = activeTab === "all" || activeTab === "chardham";

    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="min-h-screen bg-[#FDFBF7] text-[#1B2A4A] pt-[104px] sm:pt-[116px] lg:pt-[124px] pb-24"
      >
        <PageBreadcrumbs
          items={[
            { label: "Home", onClick: onBack },
            { label: "Official 2027 Price List", active: true },
          ]}
          onBack={onBack}
          backLabel="Home"
          badge="2027 Rates"
          badgeType="gold"
        />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-10">
          {/* Editorial Hero Card matching the 4-panel PDF cover */}
          <section className="rounded-3xl overflow-hidden bg-[#18181B] text-white shadow-xl border border-black/10">
            <div className="grid grid-cols-2 sm:grid-cols-4 h-36 sm:h-48 gap-0.5 bg-white/10">
              {HERO_STRIPS.map((img) => (
                <div key={img.src} className="relative overflow-hidden bg-slate-900">
                  <img
                    src={img.src}
                    alt={img.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                </div>
              ))}
            </div>

            <div className="p-6 sm:p-10 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ArrowLeft size={14} />
                  <span>Back to Home</span>
                </button>
                <span className="text-xs text-[#F5C563] font-medium">
                  GoTrek Travels · Pithoragarh · 2027 Season
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
                <div className="lg:col-span-8 space-y-3">
                  <h1 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight leading-[1.08] [text-wrap:balance]">
                    Official 2027 Price List &amp; Rate Charts
                  </h1>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                    Per-person 2027 tariffs for Adi Kailash Yatra, Darma Valley, Kailash Mansarovar (9 fixed batches), and Char Dham vehicle-wise packages. Click any rate cell to inquire or reserve directly.
                  </p>
                </div>

                <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
                  <a
                    href={PRICE_LIST_2027_PDF_URL}
                    download="Gotrek-Price-List-2027.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 rounded-xl bg-[#F5C563] hover:bg-amber-400 text-[#18181B] text-xs font-bold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Download size={15} />
                    <span>Download Rate Card PDF</span>
                  </a>
                  <a
                    href={`https://wa.me/917248285767?text=${encodeURIComponent(
                      "Namaste GoTrek Team, please share details and availability for the 2027 Price List."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold flex items-center gap-2 border border-white/15 transition-colors whitespace-nowrap shrink-0"
                  >
                    <WhatsAppIcon size={15} />
                    <span>WhatsApp Desk</span>
                  </a>
                </div>
              </div>

              {/* At-a-glance starting rates strip */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-5 border-t border-white/15 tabular-nums">
                <div>
                  <div className="text-[11px] text-slate-400">Adi Kailash Yatra</div>
                  <div className="text-xl sm:text-2xl font-serif font-bold text-[#F5C563]">
                    ₹19,000
                  </div>
                  <div className="text-[11px] text-slate-300">onwards · Ex Pithoragarh</div>
                </div>
                <div>
                  <div className="text-[11px] text-slate-400">Darma Valley</div>
                  <div className="text-xl sm:text-2xl font-serif font-bold text-[#F5C563]">
                    ₹18,500
                  </div>
                  <div className="text-[11px] text-slate-300">onwards · Ex Kathgodam</div>
                </div>
                <div>
                  <div className="text-[11px] text-slate-400">Kailash Mansarovar</div>
                  <div className="text-xl sm:text-2xl font-serif font-bold text-[#F5C563]">
                    ₹2,55,000
                  </div>
                  <div className="text-[11px] text-slate-300">+ 5% GST · 9 batches</div>
                </div>
                <div>
                  <div className="text-[11px] text-slate-400">Char Dham Yatra</div>
                  <div className="text-xl sm:text-2xl font-serif font-bold text-[#F5C563]">
                    ₹19,999
                  </div>
                  <div className="text-[11px] text-slate-300">+ 5% GST · 22 pax TT</div>
                </div>
              </div>
            </div>
          </section>

          {/* Interactive Section Filter Bar */}
          <div className="flex items-center gap-1.5 p-1.5 bg-stone-100 rounded-xl border border-[#E6E2D3] overflow-x-auto no-scrollbar">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-[#18181B] text-[#F5C563] shadow-xs"
                    : "text-[#5A5A40] hover:text-[#1B2A4A] hover:bg-white/60"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* SHEET 1: Adi Kailash Yatra 2027 */}
          {showAdi && (
            <section className="rounded-3xl bg-white border border-[#E6E2D3] overflow-hidden shadow-xs">
              <div className="grid grid-cols-3 h-20 sm:h-24 gap-0.5 bg-[#18181B]">
                <img
                  src="/images/destinations/adi-kailash4.webp"
                  alt="Adi Kailash ridge"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <img
                  src="/images/destinations/adi-kailash3.webp"
                  alt="Vyas Valley"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <img
                  src="/images/destinations/mansarovar.jpg"
                  alt="Sacred Himalayan peaks"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-8 lg:p-10">
                <AdiKailashPriceChart2027
                  onSelectRate={handleSelectRate}
                  onViewTour={onSelectDestination}
                />
              </div>
            </section>
          )}

          {/* SHEET 2: Darma Valley 2027 */}
          {showDarma && (
            <section className="rounded-3xl bg-white border border-[#E6E2D3] overflow-hidden shadow-xs">
              <div className="grid grid-cols-3 h-20 sm:h-24 gap-0.5 bg-[#18181B]">
                <img
                  src="/images/destinations/adi-kailash3.webp"
                  alt="Darma Valley landscape"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <img
                  src="/images/kailash/day-04-bhote-koshi.webp"
                  alt="Mountain river gorge"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <img
                  src="/images/kailash/day-13-bhote-koshi-return.webp"
                  alt="Alpine meadow valley"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-8 lg:p-10">
                <DarmaValleyPriceChart2027
                  onSelectRate={handleSelectRate}
                  onViewTour={onSelectDestination}
                />
              </div>
            </section>
          )}

          {/* SHEET 3: Kailash Mansarovar Yatra 2027 */}
          {showKailash && (
            <section className="rounded-3xl bg-white border border-[#E6E2D3] overflow-hidden shadow-xs">
              <div className="grid grid-cols-4 h-20 sm:h-24 gap-0.5 bg-[#18181B]">
                <img
                  src="/images/kailash/day-09-dirapuk-north.webp"
                  alt="Mount Kailash north face"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <img
                  src="/images/kailash/day-07-mansarovar.webp"
                  alt="Lake Mansarovar"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <img
                  src="/images/kailash/day-10-dolma-la.webp"
                  alt="Dolma La Pass prayer flags"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <img
                  src="/images/kailash/day-11-kailash-west.webp"
                  alt="Mount Kailash west face"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-8 lg:p-10">
                <KailashPriceChart2027
                  onSelectRate={handleSelectRate}
                  onViewTour={onSelectDestination}
                />
              </div>
            </section>
          )}

          {/* SHEET 4: Char Dham Yatra 2027 */}
          {showCharDham && (
            <section className="rounded-3xl bg-white border border-[#E6E2D3] overflow-hidden shadow-xs">
              <div className="grid grid-cols-4 h-20 sm:h-24 gap-0.5 bg-[#18181B]">
                <img
                  src="/images/chardham/yamunotri.webp"
                  alt="Yamunotri Temple"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <img
                  src="/images/chardham/gangotri.webp"
                  alt="Gangotri Temple"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <img
                  src="/images/chardham/kedarnath.webp"
                  alt="Kedarnath Temple"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <img
                  src="/images/chardham/badrinath.webp"
                  alt="Badrinath Temple"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-8 lg:p-10">
                <CharDhamRateTable2027
                  onSelectRate={handleSelectRate}
                  onViewTour={onSelectDestination}
                />
              </div>
            </section>
          )}

          {/* Contact CTA Bar */}
          <section className="rounded-3xl bg-[#18181B] text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#F5C563]">
                Ready to confirm your 2027 seat?
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 tabular-nums">
                Call / WhatsApp: +91 7248285767 / +91 7248235767 · booking@gotrektravels.com · gotrektravels.com
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="tel:+917248285767"
                className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold flex items-center gap-2 transition-colors whitespace-nowrap"
              >
                <Phone size={14} />
                <span>Call Now</span>
              </a>
              <button
                type="button"
                onClick={() => handleSelectRate("2027 Price List Custom Quote")}
                className="px-5 py-2.5 rounded-xl bg-[#F5C563] hover:bg-amber-400 text-[#18181B] text-xs font-bold flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Request Booking</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </section>
        </div>
      </motion.div>
    );
  }
);

PriceList2027Page.displayName = "PriceList2027Page";

export default PriceList2027Page;
