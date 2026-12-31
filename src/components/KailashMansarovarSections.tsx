import React, { useEffect, useMemo, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  CreditCard,
  HeartPulse,
  Info,
  MapPin,
  Mountain,
  Package,
  RotateCcw,
  ShieldCheck,
  X,
  XCircle,
  Camera,
  FileText,
  Phone,
  Sparkles,
  ArrowRight,
  AlertTriangle
} from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import type { DestinationDetail } from '../data/destinationsData';

export interface KailashDayVisual {
  image: string;
  caption: string;
  tip: string;
  note?: string;
}

export const KAILASH_DAY_IMAGES: Record<number, KailashDayVisual> = {
  1: { image: '/images/kailash/day-01-boudhanath.webp', caption: 'Boudhanath Stupa, Kathmandu', tip: 'Plan your flight to land by afternoon so you are fresh for Day 2.' },
  2: { image: '/images/kailash/day-02-pashupatinath.webp', caption: 'Pashupatinath Temple, Kathmandu', tip: 'Keep your Kailash bag light. Main suitcases stay at the Kathmandu hotel.' },
  3: { image: '/images/kailash/day-03-dhulikhel.webp', caption: 'Hills around Dhulikhel', tip: "Keep passport and permit copies in your hand bag for tomorrow's border." },
  4: { image: '/images/kailash/day-04-bhote-koshi.webp', caption: 'Bhote Koshi valley near the Nepal–Tibet border', tip: 'Keep your passport in your hand bag. Walk slowly after reaching.' },
  5: { image: '/images/kailash/day-05-nyalam.webp', caption: 'Village fields, Nyalam County', tip: 'Take a short slow walk, drink water and sleep early. Do not skip meals.' },
  6: { image: '/images/kailash/day-06-tibetan-plateau.webp', caption: 'Snow peaks on the Tibetan plateau', tip: 'Drink water often. Tell the guide early about headache or nausea.' },
  7: {
    image: '/images/kailash/mount-kailash-south-face-gotrek-travels-desktop.webp',
    caption: 'Gurla Mandhata above Lake Mansarovar',
    note: 'Pilgrims who are fit for the Kailash Parikrama are decided on this day; they should speak to the guide about pony booking. Pilgrims not doing the Parikrama stay comfortably at Mansarovar or Darchen.',
    tip: 'Washrooms here are basic. Keep a torch, wet wipes and warm layers handy.',
  },
  8: { image: '/images/kailash/day-08-mansarovar-puja.webp', caption: 'Pilgrims at the holy waters of Mansarovar', tip: 'Pack a small day bag for the Parikrama: water, snacks, rain layer, torch.' },
  9: { image: '/images/kailash/day-09-dirapuk-north.webp', caption: 'North Face of Mount Kailash, seen from Dirapuk', tip: 'Walk at your own pace. Ponies and porters can be booked through the guide.' },
  10: { image: '/images/kailash/day-10-dolma-la.webp', caption: 'Prayer flags at Dolma La Pass (5,630 m)', tip: 'Start early and keep moving steadily. Do not stop long at the top of Dolma La.' },
  11: { image: '/images/kailash/day-11-kailash-west.webp', caption: 'Mount Kailash from the west', tip: 'Rest well tonight. The long drives back begin tomorrow.' },
  12: { image: '/images/kailash/day-12-friendship-hwy.webp', caption: 'Prayer-flag gate on the Friendship Highway', tip: 'Keep your passport handy for exit formalities.' },
  13: { image: '/images/kailash/day-13-bhote-koshi-return.webp', caption: 'Bhote Koshi river, back towards Nepal', tip: 'Hand in any group items and collect your main suitcase at the hotel.' },
  14: { image: '/images/kailash/day-14-swayambhunath.webp', caption: 'Swayambhunath Stupa, Kathmandu', tip: 'A good day to buy prasad and gifts, and to rest before flying home.' },
  15: { image: '/images/kailash/day-15-pashupatinath-aarti.webp', caption: 'Evening aarti at Pashupatinath', tip: 'Keep a spare day before any fixed commitment at home. Border or weather delays are possible.' },
};

const KAILASH_GALLERY_ITEMS = [
  { src: '/images/kailash/hero-kailash-cover.webp', title: 'Golden North Face at sunrise', region: 'Parikrama' },
  { src: '/images/kailash/day-09-dirapuk-north.webp', title: 'North Face from Dirapuk', region: 'Parikrama' },
  { src: '/images/kailash/day-10-dolma-la.webp', title: 'Dolma La Pass (5,630 m)', region: 'Parikrama' },
  { src: '/images/kailash/day-11-kailash-west.webp', title: 'Mount Kailash from the west', region: 'Parikrama' },
  { src: '/images/kailash/mount-kailash-south-face-gotrek-travels-desktop.webp', title: 'Gurla Mandhata & Mansarovar', region: 'Mansarovar' },
  { src: '/images/kailash/day-08-mansarovar-puja.webp', title: 'Pilgrims at the holy waters', region: 'Mansarovar' },
  { src: '/images/kailash/mansarovar-yaks.webp', title: 'Kailash across Mansarovar', region: 'Mansarovar' },
  { src: '/images/kailash/day-05-nyalam.webp', title: 'Village fields, Nyalam County', region: 'Tibet' },
  { src: '/images/kailash/day-06-tibetan-plateau.webp', title: 'Snow peaks on the plateau', region: 'Tibet' },
  { src: '/images/kailash/day-12-friendship-hwy.webp', title: 'Prayer-flag gate on the highway', region: 'Tibet' },
  { src: '/images/kailash/day-04-bhote-koshi.webp', title: 'Bhote Koshi valley', region: 'Border' },
  { src: '/images/kailash/day-13-bhote-koshi-return.webp', title: 'River at the Nepal border', region: 'Border' },
  { src: '/images/kailash/day-01-boudhanath.webp', title: 'Boudhanath Stupa, Kathmandu', region: 'Nepal' },
  { src: '/images/kailash/day-02-pashupatinath.webp', title: 'Pashupatinath Temple', region: 'Nepal' },
  { src: '/images/kailash/day-15-pashupatinath-aarti.webp', title: 'Evening aarti, Pashupatinath', region: 'Nepal' },
  { src: '/images/kailash/day-14-swayambhunath.webp', title: 'Swayambhunath Stupa, Kathmandu', region: 'Nepal' },
  { src: '/images/kailash/day-03-dhulikhel.webp', title: 'Hills around Dhulikhel', region: 'Nepal' },
];

const KAILASH_PHOTO_CREDITS = [
  'Ponnar Maenian Kailash, Rsmn, CC0 · Cover',
  'The Pashupatinath Temple 27, Nabin K. Sapkota, CC BY-SA 4.0',
  'GurlaMandhataHorQu, Jean-Marie Hullot, CC BY-SA 4.0',
  'Kailash north, Ondřej Žváček, CC BY 2.5',
  'Boudhanath-9826, Bijay Chaurasia, CC BY-SA 4.0',
  'Dhulikhel, Nepal - panoramio (1), mohigan, CC BY-SA 3.0',
  'Bhote Koshi River in Kodari / 02, Saddam19, CC BY-SA 4.0',
  'Nyalam County-120-Schneeberge-2014, Gerd Eichmann, CC BY-SA 4.0',
  'Nyalam County-126 / 136-Tal mit Dorf-2014, Gerd Eichmann, CC BY-SA 4.0',
  'Gurla Mandhata & Mansarovar, Jean-Marie Hullot, CC BY-SA 4.0',
  'ManasarovarPilgrimsWater, Jean-Marie Hullot, CC BY-SA 4.0',
  'DrolmaLa, Jean-Marie Hullot, CC BY-SA 4.0',
  'KailashWest, Jean-Marie Hullot, CC BY-SA 4.0',
  'Friendship Highway, Tibet - DSC03159, Andrew and Annemarie, CC BY-SA 2.0',
  'Swayambhunath stupa (17851740001), Jorge Láscar, CC BY 2.0',
  'Evening aarti at Pashupatinath Temple, Getlostforever, CC BY 4.0',
  'Mt. Kailash north face view, Levinly Travel, CC BY-SA 4.0',
  'Yaks-Kailash-Manasarovar, Jean-Marie Hullot, CC BY-SA 4.0',
];

const VisaPhotoDoDontSvg: React.FC<{ variant: 'ok' | 'glasses' | 'side' | 'bg' }> = ({ variant }) => (
  <svg viewBox="0 0 90 112" className="w-16 h-20 mx-auto" aria-hidden="true">
    <rect x="1" y="1" width="88" height="110" rx="6" fill={variant === 'bg' ? '#CBD5E1' : '#FFFFFF'} stroke="#D6CFC0" strokeWidth="2" />
    <path d="M18 110c0-20 12-30 27-30s27 10 27 30" fill="#64748B" />
    {variant === 'side' ? (
      <>
        <ellipse cx="45" cy="49" rx="15" ry="20" fill="#E8B896" />
        <path d="M60 47l5 4-5 3" fill="#E8B896" />
        <circle cx="52" cy="45" r="2.2" fill="#1E293B" />
        <path d="M44 60c5 1 9 1 12-1" stroke="#7C3F19" strokeWidth="1.5" fill="none" />
      </>
    ) : (
      <>
        <ellipse cx="45" cy="49" rx="17" ry="21" fill="#E8B896" />
        {variant === 'glasses' ? (
          <>
            <rect x="31" y="42" width="12" height="8" rx="2" fill="#111827" />
            <rect x="47" y="42" width="12" height="8" rx="2" fill="#111827" />
            <line x1="43" y1="45" x2="47" y2="45" stroke="#111827" strokeWidth="2" />
          </>
        ) : (
          <>
            <circle cx="38" cy="45" r="2.2" fill="#1E293B" />
            <circle cx="52" cy="45" r="2.2" fill="#1E293B" />
          </>
        )}
        <path d="M39 59c3 2 9 2 12 0" stroke="#7C3F19" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      </>
    )}
    <circle cx="76" cy="14" r="9" fill={variant === 'ok' ? '#15803D' : '#DC2626'} />
    {variant === 'ok' ? (
      <path d="M72 14l3 3 5-6" stroke="#FFFFFF" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    ) : (
      <path d="M73 11l6 6M79 11l-6 6" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
    )}
  </svg>
);

export const WhyGotrekSection: React.FC = () => (
  <div className="p-5 sm:p-8 rounded-[24px] sm:rounded-[28px] bg-white border border-[#E6E2D3] space-y-6 shadow-2xs">
    <div className="space-y-1">
      <p className="text-[10px] font-bold uppercase tracking-widest text-amber-800">Travel With Confidence</p>
      <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#1E293B] flex items-center gap-2">
        <ShieldCheck size={21} className="text-emerald-700 shrink-0" />
        <span>Why Gotrek travels</span>
      </h3>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {[
        { title: 'UTDB Registered Tour Operator', desc: 'Uttarakhand Tourism Development Board · UTTR/PITHORAGARH/04-2026/450066' },
        { title: 'MSME (Udyam) Registered', desc: 'Government of India · UDYAM-UK-09-0011014' },
        { title: 'GST Registered', desc: 'Government of India · GSTIN 05CEQPB8319P1ZX' },
        { title: 'Secure Payments', desc: 'Only to Gotrek Travels · UCO Bank · UPI mailgotrek@okaxis' },
      ].map((item) => (
        <div key={item.title} className="p-4 rounded-2xl bg-[#FAF6EF] border border-[#E6E2D3] space-y-1">
          <div className="text-xs font-bold text-[#1E293B]">{item.title}</div>
          <p className="text-[11px] text-[#5A5A40] leading-relaxed">{item.desc}</p>
        </div>
      ))}
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
      {[
        { title: 'Rest day for acclimatisation', desc: 'A full day at Nyalam / Kyirong to let the body adjust before going higher.' },
        { title: 'A night at Mansarovar', desc: 'An evening and a morning beside the holy lake for snan and puja.' },
        { title: 'Hotel night at Darchen', desc: 'Rest before the Parikrama and start walking fresh in the morning.' },
        { title: 'Four nights in Kathmandu', desc: 'Darshan, briefing, a free day and buffer time at the end.' },
        { title: 'All pure vegetarian meals', desc: 'Breakfast, lunch and dinner through the yatra.' },
        { title: 'Experienced team', desc: 'Tour escort, Nepali team leader, Sherpa team and an English-speaking Tibetan guide.' },
        { title: 'Safety on board', desc: 'Oxygen cylinder and oximeter travel with the group.' },
        { title: 'Plain talk', desc: 'The trek, cold, washrooms and extra costs are written clearly in this guide.' },
      ].map((reason) => (
        <div key={reason.title} className="p-3.5 rounded-2xl bg-[#FDFBF7] border border-[#E6E2D3] flex items-start gap-2.5">
          <CheckCircle2 size={15} className="text-emerald-700 shrink-0 mt-0.5" />
          <div>
            <div className="font-bold text-[#1E293B]">{reason.title}</div>
            <p className="text-[11px] text-[#5A5A40] leading-snug mt-0.5">{reason.desc}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export const KailashRouteMapSection: React.FC = () => (
  <div className="p-5 sm:p-8 rounded-[24px] sm:rounded-[28px] bg-white border border-[#E6E2D3] space-y-5 shadow-2xs">
    <div className="space-y-1">
      <p className="text-[10px] font-bold uppercase tracking-widest text-amber-800">Kathmandu to Kailash</p>
      <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#1E293B] flex items-center gap-2">
        <MapPin size={21} className="text-amber-700 shrink-0" />
        <span>Route Map & Outer Parikrama</span>
      </h3>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="rounded-2xl bg-[#FAF6EF] border border-[#E6E2D3] p-4 space-y-2.5">
        <div className="text-xs font-serif font-bold text-[#1E293B]">Overland Route via Kyirong / Nyalam</div>
        <svg viewBox="0 0 560 280" className="w-full h-auto" role="img" aria-label="Route map from Kathmandu to Mount Kailash via Kyirong and Saga">
          <line x1="20" y1="185" x2="540" y2="185" stroke="#D8D0BE" strokeWidth="1" strokeDasharray="4 4" />
          <text x="26" y="176" fontSize="11" fill="#5A5A40" fontWeight="600">TIBET</text>
          <text x="26" y="202" fontSize="11" fill="#5A5A40" fontWeight="600">NEPAL</text>
          <path d="M472 238 L420 198 L372 172" stroke="#1E293B" strokeWidth="3.5" strokeDasharray="5 5" fill="none" />
          <path d="M372 172 L298 134 L194 94 L112 66" stroke="#D97706" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <polygon points="96,42 110,18 124,42" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
          <text x="80" y="13" fontSize="12" fontWeight="700" fill="#1E293B">Mt. Kailash</text>
          <ellipse cx="144" cy="126" rx="40" ry="15" fill="#7FB5CE" />
          <text x="108" y="154" fontSize="11" fill="#1E293B">Lake Mansarovar</text>
          {[
            { x: 112, y: 66, label: 'Darchen', sub: 'Day 8', dx: 12, dy: -6 },
            { x: 194, y: 94, label: 'Mansarovar', sub: 'Day 7', dx: 10, dy: -6 },
            { x: 298, y: 134, label: 'Saga', sub: 'Day 6, 11', dx: 10, dy: -6 },
            { x: 372, y: 172, label: 'Kyirong / Nyalam', sub: 'Day 4–5, 12', dx: 10, dy: -8 },
            { x: 420, y: 198, label: 'Dhulikhel', sub: 'Day 3', dx: 12, dy: 2 },
            { x: 472, y: 238, label: 'Kathmandu', sub: 'Day 1–2, 13–15', dx: -94, dy: 20 },
          ].map((pt) => (
            <g key={pt.label}>
              <circle cx={pt.x} cy={pt.y} r="7" fill="#1E293B" stroke="#F5A623" strokeWidth="2.5" />
              <text x={pt.x + pt.dx} y={pt.y + pt.dy} fontSize="11.5" fontWeight="700" fill="#1E293B">{pt.label}</text>
              <text x={pt.x + pt.dx} y={pt.y + pt.dy + 13} fontSize="10" fill="#B45309">{pt.sub}</text>
            </g>
          ))}
        </svg>
      </div>

      <div className="rounded-2xl bg-[#FAF6EF] border border-[#E6E2D3] p-4 space-y-2.5">
        <div className="text-xs font-serif font-bold text-[#1E293B]">The Outer Kailash Parikrama (~41 km)</div>
        <svg viewBox="0 0 560 280" className="w-full h-auto" role="img" aria-label="Outer Kailash Parikrama 3-day loop schematic">
          <path
            d="M110 210 C82 88, 220 34, 305 56 C415 84, 480 128, 452 178 C430 216, 270 242, 110 210 Z"
            fill="none"
            stroke="#D97706"
            strokeWidth="5"
          />
          <polygon points="248,144 268,108 288,144" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
          <text x="234" y="164" fontSize="12" fontWeight="700" fill="#1E293B">Mt. Kailash</text>
          {[
            { x: 110, y: 210, label: 'Darchen / Yam Dwar', sub: 'Start · Day 9', dx: 12, dy: -12 },
            { x: 262, y: 49, label: 'Dirapuk', sub: 'Day 9 · 14 km', dx: 12, dy: -6 },
            { x: 396, y: 86, label: 'Dolma La 5,630 m', sub: 'Day 10 highest point', dx: 12, dy: -4 },
            { x: 454, y: 174, label: 'Zuthulphuk', sub: 'Day 10 · 22 km', dx: -95, dy: 28 },
            { x: 295, y: 226, label: 'Vehicle point', sub: 'Day 11 · ~5 km', dx: -30, dy: 22 },
          ].map((pt) => (
            <g key={pt.label}>
              <circle cx={pt.x} cy={pt.y} r="7" fill="#1E293B" stroke="#F5A623" strokeWidth="2.5" />
              <text x={pt.x + pt.dx} y={pt.y + pt.dy} fontSize="11.5" fontWeight="700" fill="#1E293B">{pt.label}</text>
              <text x={pt.x + pt.dx} y={pt.y + pt.dy + 13} fontSize="10" fill="#B45309">{pt.sub}</text>
            </g>
          ))}
        </svg>
      </div>
    </div>

    <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-950 flex items-start gap-2">
      <Info size={15} className="text-amber-700 shrink-0 mt-0.5" />
      <p>
        <strong>Border route.</strong> Schematic maps for understanding only (not to scale). The plan uses the Kyirong / Nyalam side; if a crossing is closed at the time of travel, the group uses the route allowed by authorities and distances or timings will change.
      </p>
    </div>
  </div>
);

export const KailashGallerySection: React.FC = () => {
  const [region, setRegion] = useState<string>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [creditsOpen, setCreditsOpen] = useState(false);

  const regions = ['All', 'Parikrama', 'Mansarovar', 'Tibet', 'Border', 'Nepal'];
  const filtered = useMemo(
    () => (region === 'All' ? KAILASH_GALLERY_ITEMS : KAILASH_GALLERY_ITEMS.filter((i) => i.region === region)),
    [region]
  );

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setLightboxIdx((i) => (i === null ? null : (i + 1) % filtered.length));
      if (e.key === 'ArrowLeft') setLightboxIdx((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, filtered.length]);

  return (
    <div className="space-y-6">
      <div className="p-5 sm:p-8 rounded-[24px] sm:rounded-[28px] bg-white border border-[#E6E2D3] space-y-5 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1">
            <p className="text-[10px] font-bold uppercase tracking-widest text-amber-800">Along the Sacred Route</p>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#1E293B] flex items-center gap-2">
              <Camera size={21} className="text-amber-700 shrink-0" />
              <span>Yatra Photo Gallery ({KAILASH_GALLERY_ITEMS.length})</span>
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {regions.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => {
                  setRegion(r);
                  setLightboxIdx(null);
                }}
                className={`px-3 py-1 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
                  region === r
                    ? 'bg-[#1E293B] text-white'
                    : 'bg-[#F5F2ED] text-[#5A5A40] hover:bg-amber-100 hover:text-amber-950'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
          {filtered.map((item, idx) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="group relative rounded-2xl overflow-hidden border border-[#E6E2D3] bg-[#FAF6EF] aspect-[4/3] text-left cursor-pointer"
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent p-3 pt-8">
                <div className="text-[10px] font-bold uppercase tracking-wider text-amber-300">{item.region}</div>
                <div className="text-xs font-semibold text-white leading-snug">{item.title}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Collapsible Photo Credits */}
      <div className="rounded-[24px] bg-white border border-[#E6E2D3] overflow-hidden shadow-2xs">
        <button
          type="button"
          onClick={() => setCreditsOpen((o) => !o)}
          className="w-full p-4 sm:px-6 flex items-center justify-between text-left hover:bg-[#FAF6EF] transition-colors cursor-pointer"
        >
          <span className="text-xs font-bold text-[#1E293B] uppercase tracking-wider">
            Photograph Source Credits (Wikimedia Commons)
          </span>
          <ChevronDown size={16} className={`text-[#5A5A40] transition-transform ${creditsOpen ? 'rotate-180' : ''}`} />
        </button>
        {creditsOpen && (
          <div className="px-4 sm:px-6 pb-5 pt-2 border-t border-[#E6E2D3] bg-[#FDFBF7]">
            <p className="text-[11px] text-[#5A5A40] mb-3">
              Photographs show places along the sacred route (not from a single GoTrek group departure).
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] text-[#5A5A40]">
              {KAILASH_PHOTO_CREDITS.map((credit) => (
                <li key={credit} className="leading-snug">• {credit}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightboxIdx !== null && filtered[lightboxIdx] && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/92 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLightboxIdx(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
            aria-label="Close gallery viewer"
          >
            <X size={20} />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx - 1 + filtered.length) % filtered.length);
            }}
            className="absolute left-3 sm:left-6 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
            aria-label="Previous photo"
          >
            <ChevronLeft size={22} />
          </button>
          <div className="max-w-4xl w-full space-y-3" onClick={(e) => e.stopPropagation()}>
            <img
              src={filtered[lightboxIdx].src}
              alt={filtered[lightboxIdx].title}
              referrerPolicy="no-referrer"
              className="w-full max-h-[75vh] object-contain rounded-xl bg-black/40"
            />
            <div className="flex items-center justify-between text-white text-xs px-1">
              <span className="font-semibold">{filtered[lightboxIdx].title}</span>
              <span className="text-amber-300 font-mono tabular-nums">
                {lightboxIdx + 1} / {filtered.length} · {filtered[lightboxIdx].region}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx + 1) % filtered.length);
            }}
            className="absolute right-3 sm:right-6 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
            aria-label="Next photo"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      )}
    </div>
  );
};

interface KeyFactsProps {
  facts: NonNullable<DestinationDetail['keyFacts']>;
}

export const KeyFactsGrid: React.FC<KeyFactsProps> = ({ facts }) => (
  <div className="p-5 sm:p-8 rounded-[24px] sm:rounded-[28px] bg-white border border-[#E6E2D3] space-y-5 shadow-2xs">
    <div className="space-y-1">
      <p className="text-[10px] font-bold uppercase tracking-widest text-amber-800">Trip at a Glance</p>
      <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#1E293B]">Key Information</h3>
    </div>
    <div className="divide-y divide-[#E6E2D3] border border-[#E6E2D3] rounded-2xl overflow-hidden">
      {facts.map((item, idx) => (
        <div
          key={idx}
          className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 p-3.5 sm:px-5 bg-white even:bg-[#FAF6EF]/60 text-xs sm:text-sm"
        >
          <div className="font-bold text-[#1E293B]">{item.label}</div>
          <div className="sm:col-span-2 text-[#5A5A40] leading-relaxed">{item.value}</div>
        </div>
      ))}
    </div>
  </div>
);

interface DeparturesProps {
  batches: NonNullable<DestinationDetail['batches']>;
  priceText: string;
  onReserveBatch: (batchLabel: string) => void;
}

export const Departures2027Table: React.FC<DeparturesProps> = ({
  batches,
  priceText,
  onReserveBatch
}) => {
  const grouped = batches.reduce<Record<string, typeof batches>>((acc, batch) => {
    if (!acc[batch.month]) acc[batch.month] = [];
    acc[batch.month].push(batch);
    return acc;
  }, {});

  return (
    <div className="p-5 sm:p-8 rounded-[24px] sm:rounded-[28px] bg-white border border-[#E6E2D3] space-y-6 shadow-2xs">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div className="space-y-1">
          <p className="text-[10px] font-bold uppercase tracking-widest text-amber-800">Yatra Season 2027</p>
          <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#1E293B] flex items-center gap-2">
            <Calendar size={21} className="text-amber-700 shrink-0" />
            <span>Group Departures 2027</span>
          </h3>
          <p className="text-xs text-[#5A5A40]">
            Fixed group departures for the 15 Days / 14 Nights Kailash Mansarovar Yatra by road. Day 1 is your arrival in Kathmandu.
          </p>
        </div>
        <span className="text-xs font-bold text-amber-900 bg-amber-100 border border-amber-300 px-3 py-1 rounded-full w-fit shrink-0">
          {batches.length} batches · May to September
        </span>
      </div>

      <div className="space-y-3">
        {Object.entries(grouped).map(([month, monthBatches]) => (
          <div
            key={month}
            className="rounded-2xl border border-[#E6E2D3] overflow-hidden grid grid-cols-1 md:grid-cols-12"
          >
            <div className="md:col-span-3 bg-[#1E293B] text-white p-4 flex md:flex-col justify-between md:justify-center items-center md:items-start gap-1">
              <div className="font-serif font-bold text-base tracking-wide text-amber-300">{month}</div>
              <div className="text-[11px] text-slate-300">
                2027 · {monthBatches.length} {monthBatches.length === 1 ? 'batch' : 'batches'}
              </div>
            </div>

            <div className="md:col-span-9 divide-y divide-[#E6E2D3] bg-[#FDFBF7]">
              {monthBatches.map((batch) => (
                <div
                  key={batch.code}
                  className="p-3.5 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex flex-wrap items-center gap-3 sm:gap-5 min-w-0">
                    <span className="text-xs font-bold text-amber-900 bg-amber-100 border border-amber-300/80 px-2.5 py-1 rounded-lg shrink-0">
                      {batch.code}
                    </span>
                    <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm min-w-0">
                      <div>
                        <div className="font-bold text-[#1E293B] whitespace-nowrap">{batch.startDate}</div>
                        <div className="text-[10.5px] text-[#5A5A40]">Arrive Kathmandu</div>
                      </div>
                      <ArrowRight size={14} className="text-amber-700 shrink-0" />
                      <div>
                        <div className="font-bold text-[#1E293B] whitespace-nowrap">{batch.endDate}</div>
                        <div className="text-[10.5px] text-[#5A5A40]">Depart Kathmandu</div>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onReserveBatch(`${batch.code} (${batch.startDate} – ${batch.endDate})`)
                    }
                    className="min-h-[38px] px-4 py-1.5 rounded-full bg-[#1E293B] hover:bg-amber-900 text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Reserve Seat
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 rounded-2xl bg-[#1E293B] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div className="space-y-0.5">
          <div className="font-bold text-amber-300 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span>Seats are limited in every batch</span>
          </div>
          <div className="text-slate-200">
            Package: <strong className="text-white">{priceText}</strong> · Call or WhatsApp{' '}
            <strong className="text-white">+91 7248285767</strong>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onReserveBatch('Kailash Mansarovar Yatra 2027')}
          className="min-h-[40px] px-4 py-2 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs whitespace-nowrap shrink-0 cursor-pointer"
        >
          Book Your Batch
        </button>
      </div>

      <p className="text-[11px] text-[#5A5A40] italic">
        The itinerary and dates are subject to change due to weather, border procedures, permits, or other unavoidable circumstances. Any extra cost from such changes is borne by the yatri.
      </p>
    </div>
  );
};

interface AltitudeProps {
  profile: NonNullable<DestinationDetail['altitudeProfile']>;
  stats: NonNullable<DestinationDetail['parikramaStats']>;
}

export const AltitudeProfileSection: React.FC<AltitudeProps> = ({ profile, stats }) => {
  const maxAlt = Math.max(...profile.map((p) => p.meters), 5630);

  return (
    <div className="p-5 sm:p-8 rounded-[24px] sm:rounded-[28px] bg-white border border-[#E6E2D3] space-y-6 shadow-2xs">
      <div className="space-y-1">
        <p className="text-[10px] font-bold uppercase tracking-widest text-amber-800">Distance & Altitude</p>
        <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#1E293B] flex items-center gap-2">
          <Mountain size={21} className="text-amber-700 shrink-0" />
          <span>How High You Go</span>
        </h3>
        <p className="text-xs text-[#5A5A40]">Night halts and the highest point (Dolma La Pass), in metres.</p>
      </div>

      {/* Responsive Altitude Bar Chart */}
      <div className="rounded-2xl bg-[#FAF6EF] border border-[#E6E2D3] p-4 sm:p-5 overflow-x-auto no-scrollbar">
        <div className="min-w-[540px] flex items-end justify-between gap-2 h-52 pt-6 pb-2 border-b border-[#E6E2D3]">
          {profile.map((point, idx) => {
            const heightPct = Math.max(18, Math.round((point.meters / maxAlt) * 100));
            return (
              <div key={idx} className="flex-1 flex flex-col items-center justify-end h-full gap-1.5 min-w-0">
                <span
                  className={`text-[10px] font-bold font-mono tabular-nums ${
                    point.highlight ? 'text-amber-700' : 'text-[#1E293B]'
                  }`}
                >
                  {point.meters.toLocaleString('en-IN')}
                </span>
                <div
                  className={`w-full max-w-[38px] rounded-t-md transition-all ${
                    point.highlight
                      ? 'bg-gradient-to-t from-amber-600 to-amber-400 shadow-sm'
                      : 'bg-[#1E293B]'
                  }`}
                  style={{ height: `${heightPct}%` }}
                  title={`${point.place} (${point.day}): ${point.meters.toLocaleString('en-IN')} m`}
                />
              </div>
            );
          })}
        </div>
        <div className="min-w-[540px] flex items-start justify-between gap-2 pt-2">
          {profile.map((point, idx) => (
            <div key={idx} className="flex-1 text-center min-w-0">
              <div className="text-[10px] font-bold text-[#1E293B] truncate">{point.place}</div>
              <div className="text-[9.5px] text-[#5A5A40]">{point.day}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Parikrama in Numbers */}
      <div className="space-y-3">
        <h4 className="text-base font-serif font-bold text-[#1E293B]">Parikrama in Numbers</h4>
        <div className="overflow-x-auto rounded-2xl border border-[#E6E2D3]">
          <table className="w-full text-left text-xs min-w-[460px]">
            <thead className="bg-[#1E293B] text-amber-300 text-[11px] uppercase tracking-wider">
              <tr>
                <th className="py-3 px-4 font-bold">Day</th>
                <th className="py-3 px-4 font-bold">Trek</th>
                <th className="py-3 px-4 font-bold">Distance</th>
                <th className="py-3 px-4 font-bold">Time</th>
                <th className="py-3 px-4 font-bold">Highest Point</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6E2D3] bg-white">
              {stats.map((row, idx) => (
                <tr key={idx} className="even:bg-[#FAF6EF]/60">
                  <td className="py-3 px-4 font-bold text-[#1E293B] whitespace-nowrap">{row.day}</td>
                  <td className="py-3 px-4 text-[#1E293B]">{row.trek}</td>
                  <td className="py-3 px-4 text-[#5A5A40] whitespace-nowrap">{row.distance}</td>
                  <td className="py-3 px-4 text-[#5A5A40] whitespace-nowrap">{row.time}</td>
                  <td className="py-3 px-4 font-bold text-amber-900 whitespace-nowrap">{row.highestPoint}</td>
                </tr>
              ))}
              <tr className="bg-amber-50 font-bold text-[#1E293B]">
                <td className="py-3 px-4" colSpan={2}>Total on foot</td>
                <td className="py-3 px-4">approx. 41 km</td>
                <td className="py-3 px-4">3 days</td>
                <td className="py-3 px-4 text-amber-900">5,630 m (Dolma La)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-950 flex items-start gap-2">
          <Info size={15} className="text-amber-700 shrink-0 mt-0.5" />
          <p>
            <strong>Take it slow.</strong> Most of the yatra is above 3,700 m. The rest day at Nyalam / Kyirong, a slow pace, and plenty of water are the best protection against altitude sickness.
          </p>
        </div>
      </div>
    </div>
  );
};

interface YatraKitProps {
  kit: NonNullable<DestinationDetail['yatraKit']>;
}

const KitIllustration: React.FC<{ name: string }> = ({ name }) => {
  const n = name.toLowerCase();
  if (n.includes('backpack')) {
    return (
      <svg viewBox="0 0 80 80" className="w-16 h-16 mx-auto" aria-hidden="true">
        <path d="M29 22v-6a11 11 0 0 1 22 0v6" fill="none" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
        <rect x="20" y="20" width="40" height="48" rx="12" fill="#273242" />
        <rect x="26" y="42" width="28" height="20" rx="5" fill="#18202B" />
        <circle cx="40" cy="34" r="7" fill="#F5A623" />
      </svg>
    );
  }
  if (n.includes('duffel')) {
    return (
      <svg viewBox="0 0 80 80" className="w-16 h-16 mx-auto" aria-hidden="true">
        <path d="M26 28v-4a14 14 0 0 1 28 0v4" fill="none" stroke="#1E293B" strokeWidth="3.5" />
        <rect x="10" y="28" width="60" height="30" rx="15" fill="#273242" />
        <rect x="10" y="40" width="60" height="7" fill="#F5A623" />
        <rect x="20" y="28" width="5" height="30" fill="#18202B" />
        <rect x="55" y="28" width="5" height="30" fill="#18202B" />
        <text x="40" y="45.5" textAnchor="middle" fill="#1E293B" fontSize="5.5" fontWeight="800" fontFamily="sans-serif" letterSpacing="0.5">GOTREK</text>
      </svg>
    );
  }
  if (n.includes('jacket')) {
    return (
      <svg viewBox="0 0 80 80" className="w-16 h-16 mx-auto" aria-hidden="true">
        <path d="M26 18 L12 32 L18 54 L26 52 L26 66 L54 66 L54 52 L62 54 L68 32 L54 18 L48 16 Q40 24 32 16 Z" fill="#D97706" />
        <line x1="40" y1="22" x2="40" y2="66" stroke="#1E293B" strokeWidth="2.5" />
        <path d="M26 30h28M26 42h28M26 54h28" stroke="#B45309" strokeWidth="1.8" />
        <rect x="33" y="12" width="14" height="7" rx="3" fill="#B45309" />
      </svg>
    );
  }
  if (n.includes('sling')) {
    return (
      <svg viewBox="0 0 80 80" className="w-16 h-16 mx-auto" aria-hidden="true">
        <path d="M22 30 Q40 6 58 30" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
        <rect x="22" y="28" width="36" height="38" rx="8" fill="#334155" />
        <rect x="22" y="42" width="36" height="4" fill="#F5A623" />
        <rect x="32" y="50" width="16" height="10" rx="2.5" fill="#1E293B" />
      </svg>
    );
  }
  if (n.includes('tag')) {
    return (
      <svg viewBox="0 0 80 80" className="w-16 h-16 mx-auto" aria-hidden="true">
        <path d="M40 12 Q40 24 40 26" stroke="#1E293B" strokeWidth="3" fill="none" />
        <circle cx="40" cy="11" r="4" fill="none" stroke="#1E293B" strokeWidth="2.5" />
        <path d="M26 26 L54 26 L54 58 L40 68 L26 58 Z" fill="#F5A623" stroke="#B45309" strokeWidth="2" />
        <circle cx="40" cy="34" r="3.5" fill="#FDFBF7" />
        <text x="40" y="48" textAnchor="middle" fill="#1E293B" fontSize="6" fontWeight="800" fontFamily="sans-serif">GOTREK</text>
        <text x="40" y="55" textAnchor="middle" fill="#78350F" fontSize="4.5" fontWeight="700" fontFamily="sans-serif">TRAVELS</text>
      </svg>
    );
  }
  if (n.includes('toiletry') || n.includes('pouch')) {
    return (
      <svg viewBox="0 0 80 80" className="w-16 h-16 mx-auto" aria-hidden="true">
        <rect x="14" y="28" width="52" height="30" rx="8" fill="#475569" />
        <line x1="14" y1="36" x2="66" y2="36" stroke="#F5A623" strokeWidth="3" />
        <rect x="52" y="33" width="8" height="6" rx="1.5" fill="#1E293B" />
        <path d="M66 40 h5 a4 4 0 0 1 0 8 h-5" fill="none" stroke="#1E293B" strokeWidth="2.5" />
      </svg>
    );
  }
  if (n.includes('t-shirt')) {
    return (
      <svg viewBox="0 0 80 80" className="w-16 h-16 mx-auto" aria-hidden="true">
        <path d="M24 18 L10 30 L18 42 L26 36 L26 66 L54 66 L54 36 L62 42 L70 30 L56 18 L48 16 Q40 24 32 16 Z" fill="#1E293B" />
        <text x="40" y="37" textAnchor="middle" fill="#F5A623" fontSize="6" fontWeight="700" fontFamily="sans-serif">I AM</text>
        <text x="40" y="46" textAnchor="middle" fill="#FDFBF7" fontSize="6.5" fontWeight="800" fontFamily="sans-serif">KAILASHI</text>
        <text x="40" y="57" textAnchor="middle" fill="#F5A623" fontSize="4.2" fontWeight="700" fontFamily="sans-serif" letterSpacing="0.4">GOTREK TRAVELS</text>
      </svg>
    );
  }
  if (n.includes('cap')) {
    return (
      <svg viewBox="0 0 80 80" className="w-16 h-16 mx-auto" aria-hidden="true">
        <path d="M16 48 A24 22 0 0 1 64 48 Z" fill="#1E293B" />
        <text x="40" y="40" textAnchor="middle" fill="#F5A623" fontSize="6.5" fontWeight="800" fontFamily="sans-serif" letterSpacing="0.4">GOTREK</text>
        <path d="M16 46 Q40 42 64 46" fill="none" stroke="#F5A623" strokeWidth="1.5" />
        <path d="M14 48 L68 48 Q70 55 52 55 L14 55 Z" fill="#D97706" />
        <circle cx="40" cy="25" r="3" fill="#F5A623" />
      </svg>
    );
  }
  if (n.includes('keychain')) {
    return (
      <svg viewBox="0 0 80 80" className="w-16 h-16 mx-auto" aria-hidden="true">
        <circle cx="40" cy="20" r="10" fill="none" stroke="#64748B" strokeWidth="4" />
        <rect x="38" y="30" width="4" height="8" fill="#64748B" />
        <circle cx="40" cy="54" r="17" fill="#1E293B" stroke="#F5A623" strokeWidth="2.8" />
        <text x="40" y="54" textAnchor="middle" fill="#F5A623" fontSize="13" fontWeight="800" fontFamily="serif">ॐ</text>
        <text x="40" y="64" textAnchor="middle" fill="#FDFBF7" fontSize="4" fontWeight="700" fontFamily="sans-serif" letterSpacing="0.3">GOTREK</text>
      </svg>
    );
  }
  if (n.includes('chalisa')) {
    return (
      <svg viewBox="0 0 80 80" className="w-16 h-16 mx-auto" aria-hidden="true">
        <rect x="19" y="14" width="42" height="52" rx="4" fill="#9A3412" />
        <rect x="23" y="14" width="4" height="52" fill="#7C2D12" />
        <rect x="30" y="21" width="24" height="38" rx="2" fill="none" stroke="#F5A623" strokeWidth="1.8" />
        <text x="42" y="45" textAnchor="middle" fill="#F5A623" fontSize="18" fontWeight="700" fontFamily="serif">ॐ</text>
      </svg>
    );
  }
  if (n.includes('rudraksha')) {
    return (
      <svg viewBox="0 0 80 80" className="w-16 h-16 mx-auto" aria-hidden="true">
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i / 12) * Math.PI * 2;
          const cx = 40 + Math.cos(angle) * 20;
          const cy = 40 + Math.sin(angle) * 20;
          return <circle key={i} cx={cx} cy={cy} r="5.5" fill={i === 3 ? '#D97706' : '#7C3F19'} stroke="#451A03" strokeWidth="1" />;
        })}
      </svg>
    );
  }
  if (n.includes('shivling')) {
    return (
      <svg viewBox="0 0 80 80" className="w-16 h-16 mx-auto" aria-hidden="true">
        <rect x="29" y="18" width="22" height="32" rx="11" fill="#475569" />
        <rect x="33" y="27" width="14" height="2" rx="1" fill="#E2E8F0" />
        <rect x="33" y="31" width="14" height="2" rx="1" fill="#E2E8F0" />
        <rect x="33" y="35" width="14" height="2" rx="1" fill="#E2E8F0" />
        <ellipse cx="40" cy="52" rx="22" ry="7" fill="#334155" />
        <rect x="20" y="54" width="40" height="8" rx="4" fill="#1E293B" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 80 80" className="w-16 h-16 mx-auto" aria-hidden="true">
      <ellipse cx="40" cy="50" rx="26" ry="12" fill="#F5A623" stroke="#B45309" strokeWidth="2" />
      <ellipse cx="40" cy="48" rx="18" ry="7" fill="#FEF3C7" />
      <circle cx="30" cy="47" r="4" fill="#DC2626" />
      <path d="M44 46c0-6 4-10 4-14 3 3 4 7 4 12a4 4 0 0 1-8 2z" fill="#EA580C" />
    </svg>
  );
};

export const YatraKitGrid: React.FC<YatraKitProps> = ({ kit }) => (
  <div className="p-5 sm:p-8 rounded-[24px] sm:rounded-[28px] bg-white border border-[#E6E2D3] space-y-6 shadow-2xs">
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
      <div className="space-y-1">
        <p className="text-[10px] font-bold uppercase tracking-widest text-amber-800">Included in Your Package</p>
        <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#1E293B] flex items-center gap-2">
          <Package size={21} className="text-amber-700 shrink-0" />
          <span>Your Yatra Kit</span>
        </h3>
      </div>
      <span className="text-xs text-[#5A5A40] font-medium">Handed over in Kathmandu before departure</span>
    </div>

    <div className="space-y-6">
      {kit.map((group, idx) => (
        <div key={idx} className="space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-1 border-b border-[#E6E2D3] pb-1.5">
            <h4 className="text-sm sm:text-base font-serif font-bold text-[#1E293B]">{group.category}</h4>
            <span className="text-[11px] text-[#5A5A40]">{group.subtitle}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {group.items.map((item, i) => (
              <div
                key={i}
                className="p-4 rounded-2xl bg-[#FDFBF7] border border-[#E6E2D3] hover:border-amber-400/80 transition-colors text-center flex flex-col items-center gap-2"
              >
                <div className="w-20 h-20 rounded-2xl bg-[#FAF6EF] border border-[#E6E2D3]/80 flex items-center justify-center">
                  <KitIllustration name={item.name} />
                </div>
                <div className="space-y-1">
                  <div className="text-xs font-bold text-[#1E293B]">{item.name}</div>
                  <p className="text-[11px] text-[#5A5A40] leading-snug">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  </div>
);

interface HealthProps {
  guidance: NonNullable<DestinationDetail['healthGuidance']>;
  medicalKit: NonNullable<DestinationDetail['medicalKit']>;
}

export const HealthFitnessSection: React.FC<HealthProps> = ({ guidance, medicalKit }) => {
  const [checked, setChecked] = useState<Record<string, boolean>>(() => {
    try {
      const saved = window.localStorage.getItem('gotrek_km2027_medkit_v1');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const toggleItem = (item: string) => {
    setChecked((prev) => {
      const next = { ...prev, [item]: !prev[item] };
      try {
        window.localStorage.setItem('gotrek_km2027_medkit_v1', JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const resetAll = () => {
    setChecked({});
    try {
      window.localStorage.removeItem('gotrek_km2027_medkit_v1');
    } catch {}
  };

  const doneCount = medicalKit.filter((m) => checked[m]).length;

  return (
    <div className="p-5 sm:p-8 rounded-[24px] sm:rounded-[28px] bg-white border border-[#E6E2D3] space-y-6 shadow-2xs">
      <div className="space-y-1">
        <p className="text-[10px] font-bold uppercase tracking-widest text-amber-800">Health & Fitness</p>
        <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#1E293B] flex items-center gap-2">
          <HeartPulse size={21} className="text-rose-700 shrink-0" />
          <span>Prepare Your Body</span>
        </h3>
      </div>

      <div className="divide-y divide-[#E6E2D3] border border-[#E6E2D3] rounded-2xl overflow-hidden">
        {guidance.map((row, idx) => (
          <div
            key={idx}
            className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 p-3.5 sm:px-5 bg-white even:bg-[#FAF6EF]/60 text-xs"
          >
            <div className="font-bold text-[#1E293B]">{row.title}</div>
            <div className="sm:col-span-2 text-[#5A5A40] leading-relaxed">{row.detail}</div>
          </div>
        ))}
      </div>

      <div className="p-4 sm:p-5 rounded-2xl bg-[#FDFBF7] border border-amber-300/70 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-serif font-bold text-[#1E293B]">
            Recommended Personal Medical Kit ({doneCount}/{medicalKit.length})
          </h4>
          {doneCount > 0 && (
            <button
              type="button"
              onClick={resetAll}
              className="text-[11px] font-semibold text-[#5A5A40] hover:text-[#1E293B] inline-flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw size={12} />
              <span>Reset</span>
            </button>
          )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {medicalKit.map((item) => {
            const isChecked = !!checked[item];
            return (
              <button
                key={item}
                type="button"
                onClick={() => toggleItem(item)}
                className={`p-2.5 rounded-xl border text-left flex items-start gap-2 text-xs transition-colors cursor-pointer ${
                  isChecked
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : 'bg-white border-[#E6E2D3] text-[#1E293B] hover:border-amber-300'
                }`}
              >
                <span
                  className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
                    isChecked ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-[#C8C0AE] bg-white'
                  }`}
                >
                  {isChecked && <Check size={11} />}
                </span>
                <span className={isChecked ? 'line-through opacity-80' : ''}>{item}</span>
              </button>
            );
          })}
        </div>
        <p className="text-[11px] text-[#5A5A40] italic pt-1">
          General guidance only. Follow your own doctor's advice on fitness and every medicine.
        </p>
      </div>
    </div>
  );
};

interface VisaProps {
  visaProcess: NonNullable<DestinationDetail['visaProcess']>;
  visaPhotoSpecs: NonNullable<DestinationDetail['visaPhotoSpecs']>;
  registrationDocs: NonNullable<DestinationDetail['registrationDocs']>;
  preDepartureDocs: NonNullable<DestinationDetail['preDepartureDocs']>;
}

export const VisaProcessSection: React.FC<VisaProps> = ({
  visaProcess,
  visaPhotoSpecs,
  registrationDocs,
  preDepartureDocs
}) => (
  <div className="space-y-6">
    {/* Documents split: At Registration vs 1 Month Before */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="p-5 rounded-[24px] bg-white border border-amber-300/80 space-y-3 shadow-2xs">
        <h4 className="text-base font-serif font-bold text-[#1E293B] flex items-center gap-2">
          <FileText size={17} className="text-amber-700" />
          <span>At Registration</span>
        </h4>
        <ul className="space-y-2 text-xs text-[#1E293B]">
          {registrationDocs.map((doc, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <CheckCircle2 size={14} className="text-emerald-700 shrink-0 mt-0.5" />
              <span>{doc}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="p-5 rounded-[24px] bg-white border border-amber-300/80 space-y-3 shadow-2xs">
        <h4 className="text-base font-serif font-bold text-[#1E293B] flex items-center gap-2">
          <Calendar size={17} className="text-amber-700" />
          <span>1 Month Before Yatra</span>
        </h4>
        <ul className="space-y-2 text-xs text-[#1E293B]">
          {preDepartureDocs.map((doc, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <CheckCircle2 size={14} className="text-emerald-700 shrink-0 mt-0.5" />
              <span>{doc}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>

    {/* 4-Step Tibet Group Visa Process */}
    <div className="p-5 sm:p-8 rounded-[24px] sm:rounded-[28px] bg-white border border-[#E6E2D3] space-y-5 shadow-2xs">
      <div className="space-y-1">
        <p className="text-[10px] font-bold uppercase tracking-widest text-amber-800">Tibet Entry</p>
        <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#1E293B] flex items-center gap-2">
          <ShieldCheck size={21} className="text-emerald-700 shrink-0" />
          <span>Yatra Permit & Group Visa Process</span>
        </h3>
        <p className="text-xs text-[#5A5A40]">
          Your entry into Tibet runs on a group visa and a Tibet travel permit, arranged by our team as part of the package.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {visaProcess.map((s) => (
          <div key={s.step} className="p-4 rounded-2xl bg-[#FDFBF7] border border-[#E6E2D3] space-y-2">
            <span className="h-7 w-7 rounded-lg bg-[#1E293B] text-amber-300 font-bold text-xs flex items-center justify-center">
              {s.step}
            </span>
            <div className="text-xs font-bold text-[#1E293B]">{s.title}</div>
            <p className="text-[11px] text-[#5A5A40] leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-1">
          <div className="font-bold text-emerald-900">Included</div>
          <p className="text-[11px] text-emerald-950/85">Group visa and Tibet travel permit are part of the package.</p>
        </div>
        <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 space-y-1">
          <div className="font-bold text-amber-900">Alternative</div>
          <p className="text-[11px] text-amber-950/85">If a group visa is not possible for you, ask us about an individual visa option and its extra cost.</p>
        </div>
        <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 space-y-1">
          <div className="font-bold text-rose-900">Not Included</div>
          <p className="text-[11px] text-rose-950/85">Visa splitting and early-exit transport are charged extra.</p>
        </div>
      </div>
    </div>

    {/* Chinese Visa Photo Specs & Do/Don't */}
    <div className="p-5 sm:p-8 rounded-[24px] sm:rounded-[28px] bg-white border border-[#E6E2D3] space-y-5 shadow-2xs">
      <h4 className="text-lg font-serif font-bold text-[#1E293B] flex items-center gap-2">
        <Camera size={19} className="text-amber-700" />
        <span>Photo Specifications for the Chinese Visa</span>
      </h4>

      <div className="divide-y divide-[#E6E2D3] border border-[#E6E2D3] rounded-2xl overflow-hidden text-xs">
        {visaPhotoSpecs.map((spec, idx) => (
          <div key={idx} className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 p-3.5 bg-white even:bg-[#FAF6EF]/60">
            <div className="font-bold text-[#1E293B]">{spec.label}</div>
            <div className="sm:col-span-2 text-[#5A5A40]">{spec.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-[11px]">
        {[
          { variant: 'ok' as const, label: '35 × 45 mm · Front view', ok: true },
          { variant: 'glasses' as const, label: 'No dark glasses / cap', ok: false },
          { variant: 'side' as const, label: 'No side angle', ok: false },
          { variant: 'bg' as const, label: 'White background only', ok: false },
        ].map((item) => (
          <div
            key={item.label}
            className={`p-3 rounded-2xl border flex flex-col items-center gap-2 text-center font-semibold ${
              item.ok
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : 'bg-rose-50 border-rose-200 text-rose-950'
            }`}
          >
            <VisaPhotoDoDontSvg variant={item.variant} />
            <span className="inline-flex items-center gap-1">
              {item.ok ? (
                <CheckCircle2 size={13} className="text-emerald-700 shrink-0" />
              ) : (
                <XCircle size={13} className="text-rose-700 shrink-0" />
              )}
              <span>{item.label}</span>
            </span>
          </div>
        ))}
      </div>

      <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-950 flex items-start gap-2">
        <AlertTriangle size={15} className="text-amber-700 shrink-0 mt-0.5" />
        <p>
          <strong>Important:</strong> Visa and permit decisions are made by the authorities. They can be delayed, changed, or refused, and dates may move. We keep you informed at every step.
        </p>
      </div>
    </div>
  </div>
);

interface PaymentProps {
  bankDetails: NonNullable<DestinationDetail['bankDetails']>;
  bookingSteps: NonNullable<DestinationDetail['bookingSteps']>;
  priceFormatted: string;
  priceNote?: string;
  onOpenRazorpay: () => void;
  onOpenWhatsApp: () => void;
}

export const PaymentAndBookingSection: React.FC<PaymentProps> = ({
  bankDetails,
  bookingSteps,
  priceFormatted,
  priceNote,
  onOpenRazorpay,
  onOpenWhatsApp
}) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = (key: string, value: string) => {
    try {
      navigator.clipboard?.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {}
  };

  const rows = [
    { key: 'name', label: 'Account Name', value: bankDetails.accountName },
    { key: 'account', label: 'Account No.', value: bankDetails.accountNumber },
    { key: 'ifsc', label: 'IFSC Code', value: bankDetails.ifsc },
    { key: 'bank', label: 'Bank', value: bankDetails.bank },
    { key: 'upi', label: 'UPI ID', value: bankDetails.upiId },
    { key: 'razorpay', label: 'Razorpay', value: bankDetails.razorpayLink }
  ];

  return (
    <div className="space-y-6">
      {/* Official Price Card */}
      <div className="p-6 sm:p-8 rounded-[28px] bg-[#1E293B] border-b-4 border-amber-400 text-white text-center space-y-3 shadow-lg">
        <p className="text-[11px] font-bold uppercase tracking-widest text-amber-300">Package Price</p>
        <div className="flex flex-wrap items-baseline justify-center gap-2">
          <span className="text-3xl sm:text-5xl font-serif font-bold text-white">{priceFormatted}</span>
          {priceNote && (
            <span className="text-sm sm:text-lg font-bold text-amber-300">{priceNote}</span>
          )}
        </div>
        <p className="text-xs text-slate-300">
          Per person · 15 Days / 14 Nights · Ex-Kathmandu · 2027 group batches
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={onOpenWhatsApp}
            className="min-h-[42px] px-5 py-2.5 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs flex items-center gap-2 transition-colors cursor-pointer"
          >
            <WhatsAppIcon size={15} />
            <span>WhatsApp Us</span>
          </button>
          <a
            href="tel:+917248285767"
            className="min-h-[42px] px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs flex items-center gap-2 transition-colors"
          >
            <Phone size={14} className="text-amber-300" />
            <span>Call +91 7248285767</span>
          </a>
          <button
            type="button"
            onClick={onOpenRazorpay}
            className="min-h-[42px] px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-2 transition-colors cursor-pointer"
          >
            <CreditCard size={14} />
            <span>Pay Online</span>
          </button>
        </div>
      </div>

      {/* Bank Details */}
      <div className="p-5 sm:p-8 rounded-[24px] sm:rounded-[28px] bg-white border border-[#E6E2D3] space-y-4 shadow-2xs">
        <h3 className="text-xl font-serif font-bold text-[#1E293B]">Official Bank & Payment Details</h3>
        <div className="divide-y divide-[#E6E2D3] border border-[#E6E2D3] rounded-2xl overflow-hidden text-xs sm:text-sm">
          {rows.map((row) => (
            <div
              key={row.key}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3.5 sm:px-5 bg-white even:bg-[#FAF6EF]/60"
            >
              <div className="sm:w-36 font-bold text-[#1E293B] shrink-0">{row.label}</div>
              <div className="flex items-center justify-between sm:justify-end gap-2 flex-1 min-w-0">
                <span className="font-mono text-xs sm:text-sm text-[#1E293B] break-all">{row.value}</span>
                {['account', 'ifsc', 'upi'].includes(row.key) && (
                  <button
                    type="button"
                    onClick={() => handleCopy(row.key, row.value)}
                    className="min-h-[32px] px-2.5 py-1 rounded-lg bg-[#F5F2ED] hover:bg-amber-100 border border-[#E6E2D3] text-[11px] font-semibold text-[#1E293B] flex items-center gap-1 shrink-0 cursor-pointer"
                    aria-label={`Copy ${row.label}`}
                  >
                    {copiedKey === row.key ? <Check size={12} className="text-emerald-700" /> : <Copy size={12} />}
                    <span>{copiedKey === row.key ? 'Copied' : 'Copy'}</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <div className="p-4 rounded-2xl bg-[#FAF6EF] border border-[#E6E2D3] flex items-center gap-4">
            <div className="p-2 rounded-xl bg-white border border-[#E6E2D3] shrink-0">
              <QRCodeSVG
                value={`upi://pay?pa=${bankDetails.upiId}&pn=${encodeURIComponent(bankDetails.accountName)}&cu=INR`}
                size={76}
                bgColor="#FFFFFF"
                fgColor="#1E293B"
                level="M"
              />
            </div>
            <div className="space-y-1 text-xs">
              <div className="font-bold text-[#1E293B]">Scan to Pay via UPI</div>
              <div className="font-mono text-[11px] text-amber-900 break-all">{bankDetails.upiId}</div>
              <div className="text-[10.5px] text-[#5A5A40]">Verify name: Gotrek Travels / Pawan Singh Bisht</div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#FAF6EF] border border-[#E6E2D3] flex items-center gap-4">
            <div className="p-2 rounded-xl bg-white border border-[#E6E2D3] shrink-0">
              <QRCodeSVG
                value="https://wa.me/917248285767"
                size={76}
                bgColor="#FFFFFF"
                fgColor="#1E293B"
                level="M"
              />
            </div>
            <div className="space-y-1 text-xs">
              <div className="font-bold text-[#1E293B]">Scan to Chat on WhatsApp</div>
              <div className="font-mono text-[11px] text-emerald-800">+91 7248285767</div>
              <div className="text-[10.5px] text-[#5A5A40]">Share payment receipt & passport docs</div>
            </div>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-950 flex items-start gap-2">
          <ShieldCheck size={16} className="text-amber-700 shrink-0 mt-0.5" />
          <p>{bankDetails.safetyNote}</p>
        </div>
      </div>

      {/* 5-Step How to Book */}
      <div className="p-5 sm:p-8 rounded-[24px] sm:rounded-[28px] bg-white border border-[#E6E2D3] space-y-5 shadow-2xs">
        <h3 className="text-xl font-serif font-bold text-[#1E293B] flex items-center gap-2">
          <Sparkles size={19} className="text-amber-700" />
          <span>How to Book</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {bookingSteps.map((b) => (
            <div key={b.step} className="p-4 rounded-2xl bg-[#FDFBF7] border border-[#E6E2D3] space-y-2">
              <span className="h-7 w-7 rounded-lg bg-[#1E293B] text-amber-300 font-bold text-xs flex items-center justify-center">
                {b.step}
              </span>
              <div className="text-xs font-bold text-[#1E293B]">{b.title}</div>
              <p className="text-[11px] text-[#5A5A40] leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-[11px] text-[#5A5A40] pt-2 border-t border-[#E6E2D3] flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="inline-flex items-center gap-1">
            <MapPin size={12} className="text-amber-700" />
            Chandrabhaga, SSB Road, Aincholi, Pithoragarh 262530
          </span>
          <span>UTDB: UTTR/PITHORAGARH/04-2026/450066</span>
          <span>MSME: UDYAM-UK-09-0011014</span>
          <span>GSTIN: 05CEQPB8319P1ZX</span>
        </div>
      </div>
    </div>
  );
};
