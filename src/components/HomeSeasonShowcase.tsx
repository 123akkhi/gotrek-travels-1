import React from 'react';
import { ArrowRight, Calendar } from 'lucide-react';

interface HomeSeasonShowcaseProps {
  onSelectDestination: (slug: string) => void;
  onOpenInquiry: (destination: string) => void;
}

export const HomeSeasonShowcase: React.FC<HomeSeasonShowcaseProps> = ({
  onSelectDestination,
  onOpenInquiry,
}) => {
  return (
    <section className="bg-[#FDFBF7] py-12 sm:py-16 border-b border-[#E6E2D3]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#B45309]">2027 Pilgrimage Season</p>
            <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#1B2A4A] tracking-tight">
              Two Flagship Sacred Journeys
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#5A5A40] max-w-md">
            Direct local operations from Pithoragarh, Dharchula, and Kathmandu with fixed 2027 departures and full permit management.
          </p>
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Marquee Feature — Kailash Mansarovar 2027 */}
          <div
            onClick={() => onSelectDestination('kailash-mansarovar')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') onSelectDestination('kailash-mansarovar');
            }}
            className="lg:col-span-7 group relative rounded-3xl overflow-hidden bg-[#121417] min-h-[340px] sm:min-h-[400px] flex flex-col justify-end cursor-pointer shadow-sm"
          >
            <img
              src="/images/kailash/hero-kailash-cover.webp"
              alt="Golden sunrise on the North Face of Mount Kailash"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/95 via-[#0F172A]/45 to-transparent" />

            <div className="relative z-10 p-6 sm:p-8 space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#F5C563]">
                <span>15 Days / 14 Nights</span>
                <span aria-hidden="true">·</span>
                <span>Ex-Kathmandu</span>
                <span aria-hidden="true">·</span>
                <span>9 Fixed Batches</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white leading-tight">
                Kailash Mansarovar Yatra 2027
              </h3>

              <p className="text-xs sm:text-sm text-slate-200 max-w-xl leading-relaxed">
                Overland via Kyirong / Nyalam with Lake Mansarovar stay, Dolma La Pass (5,630 m) Parikrama, Tibet Group Visa, pure vegetarian meals, and full GoTrek Yatra Kit.
              </p>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-white/15">
                <div className="text-white">
                  <span className="text-xl sm:text-2xl font-serif font-bold tabular-nums">₹2,55,000</span>
                  <span className="text-xs text-[#F5C563] font-medium ml-1.5">+ 5% GST / person</span>
                </div>

                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E67E22] group-hover:bg-[#d36e17] text-white text-xs font-bold transition-colors whitespace-nowrap">
                  <span>Explore 2027 Guide</span>
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </div>
          </div>

          {/* Secondary Feature — Adi Kailash & Om Parvat 2027 */}
          <div className="lg:col-span-5 rounded-3xl overflow-hidden bg-[#1B2A4A] flex flex-col justify-between shadow-sm">
            <div
              onClick={() => onSelectDestination('adi-kailash')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') onSelectDestination('adi-kailash');
              }}
              className="relative h-48 sm:h-56 overflow-hidden cursor-pointer group"
            >
              <img
                src="/images/destinations/adi-kailash4.webp"
                alt="Adi Kailash and Parvati Sarovar in Kumaon Himalayas"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B2A4A] via-[#1B2A4A]/25 to-transparent" />
            </div>

            <div className="p-6 sm:p-7 pt-2 flex-1 flex flex-col justify-between gap-4 text-white">
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#F5C563]">
                  <span>100% Indian Territory</span>
                  <span aria-hidden="true">·</span>
                  <span>No China Visa</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-serif font-bold leading-tight">
                  Adi Kailash &amp; Om Parvat Yatra 2027
                </h3>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Every alternate day from Ex-Delhi, Dehradun, or Kathgodam. May–June (31 departures) and Sep–Nov (34 departures). Max 30 seats per group.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-white/15">
                <button
                  type="button"
                  onClick={() => onSelectDestination('adi-kailash')}
                  className="flex-1 min-w-[140px] px-4 py-2.5 rounded-full bg-white hover:bg-[#FAF6EF] text-[#1B2A4A] text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Calendar size={14} className="text-[#B45309]" />
                  <span>View 65 Dates</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenInquiry('Adi Kailash & Om Parvat Yatra 2027')}
                  className="px-4 py-2.5 rounded-full bg-[#E67E22] hover:bg-[#d36e17] text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  Reserve Seat
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
