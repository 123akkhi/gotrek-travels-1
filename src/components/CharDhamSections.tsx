import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { CharDhamRateTable2027 } from './PriceList2027Sections';
import {
  AlertTriangle,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  CreditCard,
  Download,
  FileText,
  Flag,
  MapPin,
  Mountain,
  Phone,
  Plane,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Train,
  Utensils,
  Globe,
  Info,
  HeartPulse,
  ArrowRight,
  Footprints,
} from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

export interface CharDhamDayVisual {
  badge: string;
  title: string;
  image: string;
  alt: string;
  altitude: string;
  dedicatedTo: string;
  significance?: string;
  accessLabel: string;
  accessValue: string;
  spots: { name: string; detail: string }[];
  secondaryGroupTitle?: string;
  secondarySpots?: { name: string; detail: string }[];
}

export const CHAR_DHAM_DAY_VISUALS: Record<number, CharDhamDayVisual> = {
  2: {
    badge: 'Day 2 · First Dham',
    title: 'Yamunotri',
    image: '/images/chardham/yamunotri.webp',
    alt: 'Yamunotri Temple decorated with marigold garlands',
    altitude: 'approx. 3,290 m',
    dedicatedTo: 'Goddess Yamuna',
    accessLabel: 'Trek',
    accessValue: 'approx. 6 km one way from Janki Chatti',
    spots: [
      { name: 'Janki Chatti', detail: 'Starting point of the trek to Yamunotri' },
      { name: 'Yamunotri Temple', detail: 'Seat of Goddess Yamuna' },
      { name: 'Surya Kund', detail: 'Hot spring where rice is cooked as prasad' },
      { name: 'Divya Shila', detail: 'Sacred rock worshipped before darshan' },
    ],
  },
  4: {
    badge: 'Day 4 · Second Dham',
    title: 'Gangotri',
    image: '/images/chardham/gangotri.webp',
    alt: 'Gangotri Temple white granite shrine in the Bhagirathi valley',
    altitude: 'approx. 3,100 m',
    dedicatedTo: 'Goddess Ganga',
    accessLabel: 'Access',
    accessValue: 'By road up to Gangotri',
    spots: [
      { name: 'Gangotri Temple', detail: 'White stone temple of Maa Ganga' },
      { name: 'Bhagirathi River', detail: 'The holy river flowing beside the temple' },
      { name: 'Surya Kund', detail: 'Where the Bhagirathi falls through a rocky gorge' },
    ],
  },
  6: {
    badge: 'Day 6 · Third Dham',
    title: 'Kedarnath',
    image: '/images/chardham/kedarnath.webp',
    alt: 'Kedarnath Temple against the Garhwal Himalayan peaks',
    altitude: 'approx. 3,580 m',
    dedicatedTo: 'Lord Shiva',
    significance: 'One of the twelve Jyotirlingas',
    accessLabel: 'Trek',
    accessValue: 'approx. 16 to 18 km one way from Gaurikund',
    spots: [
      { name: 'Kedarnath Temple', detail: 'Darshan of Baba Kedar' },
      { name: 'Adi Shankaracharya Samadhi', detail: 'Memorial located behind the temple' },
      { name: 'Bhairavnath Temple', detail: 'Guardian deity of Kedarnath, on the hill above' },
    ],
  },
  9: {
    badge: 'Day 9 · Fourth Dham',
    title: 'Badrinath',
    image: '/images/chardham/badrinath.webp',
    alt: 'Badrinath Temple facade with sacred flag in Chamoli',
    altitude: 'approx. 3,100 m',
    dedicatedTo: 'Lord Vishnu',
    accessLabel: 'Access',
    accessValue: 'By road up to Badrinath',
    spots: [
      { name: 'Badrinath Temple', detail: 'Darshan of Badri Vishal' },
      { name: 'Tapt Kund', detail: 'Hot spring for the holy dip' },
      { name: 'Brahma Kapal', detail: 'Ghat for ancestral rites' },
      { name: 'Narad Kund', detail: 'Sacred pool beside Tapt Kund' },
    ],
    secondaryGroupTitle: 'Mana Village',
    secondarySpots: [
      { name: 'Vyas Gufa', detail: 'Cave linked with Ved Vyas' },
      { name: 'Ganesh Gufa', detail: 'Cave linked with Lord Ganesha' },
      { name: 'Bhim Pul', detail: 'Natural stone bridge' },
      { name: 'Saraswati River', detail: 'Seen flowing beneath Bhim Pul' },
    ],
  },
};

export const CHAR_DHAM_KEY_INFO: { label: string; value: string; highlight?: boolean }[] = [
  { label: 'Tour', value: 'Char Dham Yatra – Yamunotri, Gangotri, Kedarnath, Badrinath' },
  { label: 'Duration', value: '10 Days / 9 Nights (Day 0 is self arrival in Haridwar)' },
  { label: 'Start / End', value: 'Haridwar to Haridwar' },
  { label: 'Trip Type', value: 'Group Tour' },
  { label: 'Night Stays', value: 'Barkot (2), Uttarkashi (2), Phata (2), Kedarnath (1), Pipalkoti (2)' },
  { label: 'Meals', value: '9 Breakfasts and 9 Dinners, pure vegetarian' },
  { label: 'Kedarnath', value: 'By trek from Gaurikund, approx. 16 to 18 km one way' },
  { label: 'Departures', value: '8 May · 20 May · 10 June · 20 June 2027', highlight: true },
  { label: 'Registration', value: 'Char Dham Yatra registration is mandatory for every yatri' },
  { label: 'Documents', value: 'Aadhaar card, passport-size photo, medical history documents (if any)' },
];

export const FOUR_DHAMS_CARDS = [
  {
    slug: 'yamunotri-dham',
    title: 'Yamunotri · Day 2',
    desc: 'Source of the Yamuna, dedicated to Goddess Yamuna',
    altitude: 'approx. 3,290 m',
    access: '6 km trek from Janki Chatti',
    image: '/images/chardham/yamunotri.webp',
  },
  {
    slug: 'gangotri-dham',
    title: 'Gangotri · Day 4',
    desc: 'Seat of Goddess Ganga, on the banks of the Bhagirathi',
    altitude: 'approx. 3,100 m',
    access: 'By road up to Gangotri',
    image: '/images/chardham/gangotri.webp',
  },
  {
    slug: 'kedarnath-dham',
    title: 'Kedarnath · Day 6',
    desc: 'One of the twelve Jyotirlingas of Lord Shiva',
    altitude: 'approx. 3,580 m',
    access: '16–18 km trek from Gaurikund',
    image: '/images/chardham/kedarnath.webp',
  },
  {
    slug: 'badrinath-dham',
    title: 'Badrinath · Day 9',
    desc: 'Abode of Lord Vishnu, on the banks of the Alaknanda',
    altitude: 'approx. 3,100 m',
    access: 'By road up to Badrinath',
    image: '/images/chardham/badrinath.webp',
  },
];

export const CHAR_DHAM_BATCHES_2027 = [
  { month: 'May 2027', code: 'CD-27-01', startDate: '8 May 2027', endDate: '17 May 2027', note: 'Opening Season Batch' },
  { month: 'May 2027', code: 'CD-27-02', startDate: '20 May 2027', endDate: '29 May 2027', note: 'Summer Peak Batch' },
  { month: 'June 2027', code: 'CD-27-03', startDate: '10 June 2027', endDate: '19 June 2027', note: 'Pre-Monsoon Batch' },
  { month: 'June 2027', code: 'CD-27-04', startDate: '20 June 2027', endDate: '29 June 2027', note: 'Final June Batch' },
];

export const KEDARNATH_TREK_STOPS = [
  { num: '1', name: 'Gaurikund' },
  { num: '2', name: 'Jungle Chatti' },
  { num: '3', name: 'Bheembali' },
  { num: '4', name: 'Lincholi' },
  { num: '5', name: 'Kedarnath' },
];

export const CHAR_DHAM_TREK_PREP = [
  'Start walking regularly for a few weeks before the yatra.',
  'Carry a small day bag with water, dry snacks, a torch and your personal medicines.',
  'Wear trekking shoes with good grip and keep a raincoat or poncho handy.',
  'Walk at a steady pace, drink water often and tell the tour captain at once if you feel unwell.',
  'If you have a heart, breathing or blood pressure condition, consult your doctor before booking.',
];

export const CHAR_DHAM_GOOD_TO_KNOW = [
  'Darshan timings, road conditions and weather can change the order or duration of sightseeing.',
  'This is a trekking itinerary: Yamunotri and Kedarnath are both covered on foot. Ponies and palkis are usually available locally at extra cost.',
  'Optional activities depend on the time available and are not guaranteed.',
  'Carry warm clothes, rainwear, comfortable trekking shoes and personal medicines.',
];

export const CHAR_DHAM_TERMS = [
  {
    num: 1,
    title: 'Booking & Payment',
    points: [
      'A non-refundable booking amount of ₹3,000 per person is required to confirm your seat.',
      'The remaining amount must be paid at least 7 days before the trip. For bookings made within 15 days of departure, full payment is required immediately.',
      'Your seat is secured only after confirmation by email.',
    ],
  },
  {
    num: 2,
    title: 'Cancellation by Participant',
    points: [
      'All cancellations must be emailed to us. The refund is based on the date we receive your email.',
      '30+ days before departure: loss of the ₹3,000 per person booking amount',
      '20–30 days: 50% refund',
      '7–20 days: 25% refund',
      'Less than 7 days: no refund. No refunds for no-shows or voluntary withdrawal after the trip begins.',
    ],
  },
  {
    num: 3,
    title: 'Cancellation by Gotrek travels',
    points: [
      'If we cancel due to low bookings, safety or operational reasons, you will receive a full refund of payments made to us.',
    ],
  },
  {
    num: 4,
    title: 'Health & Fitness',
    points: [
      'You must disclose any medical conditions, including surgeries, allergies or chronic issues.',
      'For treks above 3,500 metres, a medical fitness certificate issued within 15 days of departure is mandatory.',
      "We may refuse participants deemed unfit or unsafe for the trip. The trip leader's decision is final.",
    ],
  },
  {
    num: 5,
    title: 'Force Majeure',
    points: [
      'We are not liable for delays, losses or cancellations caused by natural disasters, weather, strikes, epidemics or government actions. We may offer credit or alternate dates, but refunds are not guaranteed.',
    ],
  },
  {
    num: 6,
    title: 'Governing Law',
    points: [
      'These terms are governed by Indian law. All disputes fall under the exclusive jurisdiction of the courts in Nainital, Uttarakhand.',
    ],
  },
];

export const CHAR_DHAM_BRIEF_ITINERARY = [
  { day: '0', title: 'Haridwar Arrival', desc: 'Har Ki Pauri, Ganga Aarti and temples (self visiting)' },
  { day: '1', title: 'Haridwar to Barkot', desc: 'Mussoorie Hills view, Kempty Falls' },
  { day: '2', title: 'Barkot – Yamunotri – Barkot', desc: 'Yamunotri Temple, Surya Kund, Divya Shila' },
  { day: '3', title: 'Barkot to Uttarkashi', desc: 'Kashi Vishwanath Temple' },
  { day: '4', title: 'Uttarkashi – Gangotri – Uttarkashi', desc: 'Gangotri Temple, Bhagirathi River, Surya Kund' },
  { day: '5', title: 'Uttarkashi to Phata', desc: 'Rudraprayag Sangam' },
  { day: '6', title: 'Phata to Kedarnath', desc: 'Trek from Gaurikund, Kedarnath Temple and nearby shrines' },
  { day: '7', title: 'Kedarnath to Phata', desc: 'Return trek to Gaurikund, drive to Phata and rest' },
  { day: '8', title: 'Phata to Pipalkoti', desc: 'Guptkashi, Chopta Valley, Tungnath (optional)' },
  { day: '9', title: 'Pipalkoti – Badrinath – Mana Village – Pipalkoti', desc: 'Badrinath Temple and Mana Village' },
  { day: '10', title: 'Pipalkoti – Rishikesh – Haridwar', desc: 'Panch Prayag, Dhari Devi, Rishikesh, evening drop' },
];

/* -------------------------------------------------------------------------- */
/*  1. Key Information Table + The Four Dhams Strip (Page 2)                  */
/* -------------------------------------------------------------------------- */
export const CharDhamKeyInfoSection: React.FC<{
  onSelectDestination?: (slug: string) => void;
}> = ({ onSelectDestination }) => (
  <div className="p-6 sm:p-8 rounded-[28px] bg-white border border-[#E6E2D3] space-y-6 shadow-2xs">
    <div className="space-y-1 border-b border-[#E6E2D3] pb-4">
      <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#B45309]">
        Trip at a Glance
      </div>
      <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#1B2A4A]">
        Key Information
      </h3>
    </div>

    <div className="rounded-2xl border border-[#E6E2D3] overflow-hidden divide-y divide-[#E6E2D3]">
      {CHAR_DHAM_KEY_INFO.map((row) => (
        <div
          key={row.label}
          className="grid grid-cols-1 sm:grid-cols-[180px_1fr] bg-white hover:bg-[#FAF6EF]/60 transition-colors"
        >
          <div className="px-4 py-3 bg-[#F5F2ED] font-bold text-xs text-[#1B2A4A] sm:border-r border-[#E6E2D3]">
            {row.label}
          </div>
          <div
            className={`px-4 py-3 text-xs sm:text-sm ${
              row.highlight ? 'font-bold text-[#1B2A4A]' : 'text-[#475569]'
            }`}
          >
            {row.value}
          </div>
        </div>
      ))}
    </div>

    {/* The Four Dhams */}
    <div className="space-y-3 pt-2">
      <h4 className="text-lg font-serif font-bold text-[#1B2A4A]">The Four Dhams</h4>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {FOUR_DHAMS_CARDS.map((dham) => (
          <div
            key={dham.slug}
            className="flex items-stretch gap-3 p-3 rounded-2xl bg-[#F5F2ED] border border-[#E6E2D3] hover:border-amber-400 transition-all"
          >
            <div className="w-24 sm:w-28 rounded-xl overflow-hidden shrink-0 bg-[#1B2A4A]/10 aspect-[4/3]">
              <img
                src={dham.image}
                alt={dham.title}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-between min-w-0 flex-1 py-0.5">
              <div className="space-y-1">
                <div className="font-serif font-bold text-sm text-[#1B2A4A] leading-snug">
                  {dham.title}
                </div>
                <p className="text-[11px] text-[#475569] leading-snug">
                  {dham.desc}
                </p>
                <div className="text-[10px] font-semibold text-[#B45309] tabular-nums">
                  {dham.altitude} · {dham.access}
                </div>
              </div>
              {onSelectDestination && (
                <button
                  onClick={() => onSelectDestination(dham.slug)}
                  className="text-[10px] font-bold uppercase tracking-wider text-[#1B2A4A] hover:text-[#B45309] flex items-center gap-1 pt-1 cursor-pointer w-fit"
                >
                  <span>Full shrine guide</span>
                  <ArrowRight size={11} />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

/* -------------------------------------------------------------------------- */
/*  2. Route Map Schematic SVG (Page 3)                                       */
/* -------------------------------------------------------------------------- */
export const CharDhamRouteMapSection: React.FC = () => (
  <div className="p-6 sm:p-8 rounded-[28px] bg-white border border-[#E6E2D3] space-y-5 shadow-2xs">
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
      <div>
        <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#B45309]">
          Your Journey
        </div>
        <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#1B2A4A]">
          Route Map
        </h3>
      </div>
      <div className="flex flex-wrap items-center gap-4 text-[11px] font-semibold text-[#475569]">
        <span className="flex items-center gap-1.5">
          <span className="w-4 h-1 rounded-full bg-[#D97706] inline-block" />
          Onward yatra (Day 1 to 9)
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-4 h-1 rounded-full bg-[#0F766E] inline-block" />
          Return (Day 10)
        </span>
      </div>
    </div>

    <div className="rounded-2xl bg-[#F3EFE8] border border-[#E6E2D3] p-3 sm:p-5 overflow-x-auto">
      <svg
        viewBox="0 0 760 520"
        className="w-full min-w-[540px] h-auto block"
        role="img"
        aria-label="Char Dham Yatra 2027 illustrative route map from Haridwar via Yamunotri, Gangotri, Kedarnath and Badrinath"
      >
        {/* Subtle Himalayan peak silhouettes */}
        <polygon points="295,120 350,48 405,120" fill="#E3E6EC" />
        <polygon points="350,48 370,74 358,76 348,68 338,76 328,74" fill="#FFFFFF" opacity="0.85" />
        <polygon points="480,145 552,46 626,145" fill="#E3E6EC" />
        <polygon points="552,46 575,78 560,81 550,70 538,80 528,77" fill="#FFFFFF" opacity="0.85" />
        <polygon points="595,165 656,82 720,165" fill="#E6E8ED" />
        <polygon points="656,82 674,107 662,109 655,100 644,108 637,106" fill="#FFFFFF" opacity="0.8" />

        {/* Onward Route (Day 1 to 9) */}
        <path
          d="M 130 458 L 95 290 L 145 170 L 250 100 L 145 170 L 245 198 L 432 108 L 245 198 L 452 348 L 458 250 L 490 190 L 458 250 L 538 286 L 628 302 L 656 196"
          fill="none"
          stroke="#D97706"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Return Route (Day 10) */}
        <path
          d="M 628 302 C 612 340, 582 356, 548 356 C 512 356, 486 350, 452 348 C 392 348, 355 376, 302 388 C 254 398, 214 402, 186 414 C 166 426, 146 442, 130 458"
          fill="none"
          stroke="#0F766E"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Four Dham golden shrines */}
        {[
          { cx: 250, cy: 100, label: 'Yamunotri', sub: 'Dham 1 · Day 2' },
          { cx: 432, cy: 108, label: 'Gangotri', sub: 'Dham 2 · Day 4' },
          { cx: 490, cy: 190, label: 'Kedarnath', sub: 'Dham 3 · Day 6' },
          { cx: 656, cy: 196, label: 'Badrinath', sub: 'Dham 4 · Day 9' },
        ].map((dham) => (
          <g key={dham.label}>
            <circle cx={dham.cx} cy={dham.cy} r="17" fill="#FBBF24" />
            <circle cx={dham.cx} cy={dham.cy} r="11" fill="#18181B" />
            <path
              d={`M ${dham.cx - 6} ${dham.cy + 5} L ${dham.cx - 6} ${dham.cy - 1} L ${dham.cx} ${dham.cy - 7} L ${dham.cx + 6} ${dham.cy - 1} L ${dham.cx + 6} ${dham.cy + 5} Z`}
              fill="#FBBF24"
            />
            <text
              x={dham.cx}
              y={dham.cy - 40}
              textAnchor="middle"
              fontFamily="Georgia, serif"
              fontSize="17"
              fontWeight="700"
              fill="#1B2A4A"
            >
              {dham.label}
            </text>
            <text
              x={dham.cx}
              y={dham.cy - 23}
              textAnchor="middle"
              fontSize="12"
              fontWeight="600"
              fill="#92400E"
            >
              {dham.sub}
            </text>
          </g>
        ))}

        {/* Night stay nodes (dark filled) */}
        {[
          { cx: 145, cy: 170, label: 'Barkot', sub: '2 nights', tx: 100, ty: 184, anchor: 'end' as const },
          { cx: 245, cy: 198, label: 'Uttarkashi', sub: '2 nights', tx: 205, ty: 222, anchor: 'middle' as const },
          { cx: 458, cy: 250, label: 'Phata', sub: '2 nights', tx: 440, ty: 252, anchor: 'end' as const },
          { cx: 628, cy: 302, label: 'Pipalkoti', sub: '2 nights', tx: 646, ty: 305, anchor: 'start' as const },
          { cx: 130, cy: 458, label: 'Haridwar', sub: 'Start / End', tx: 148, ty: 462, anchor: 'start' as const },
        ].map((node) => (
          <g key={node.label}>
            <circle cx={node.cx} cy={node.cy} r="9" fill="#18181B" />
            <text
              x={node.tx}
              y={node.ty}
              textAnchor={node.anchor}
              fontSize="14"
              fontWeight="700"
              fill="#1B2A4A"
            >
              {node.label}
            </text>
            <text
              x={node.tx}
              y={node.ty + 15}
              textAnchor={node.anchor}
              fontSize="11.5"
              fontWeight="600"
              fill="#92400E"
            >
              {node.sub}
            </text>
          </g>
        ))}

        {/* En-route white nodes */}
        {[
          { cx: 95, cy: 290, label: 'Mussoorie', tx: 112, ty: 295, anchor: 'start' as const },
          { cx: 538, cy: 286, label: 'Chopta', tx: 542, ty: 271, anchor: 'middle' as const },
          { cx: 548, cy: 356, label: 'Karnaprayag', tx: 556, ty: 380, anchor: 'start' as const },
          { cx: 452, cy: 348, label: 'Rudraprayag', tx: 448, ty: 374, anchor: 'middle' as const },
          { cx: 302, cy: 388, label: 'Devprayag', tx: 308, ty: 412, anchor: 'start' as const },
          { cx: 186, cy: 414, label: 'Rishikesh', tx: 200, ty: 432, anchor: 'start' as const },
        ].map((node) => (
          <g key={node.label}>
            <circle cx={node.cx} cy={node.cy} r="6" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.5" />
            <text
              x={node.tx}
              y={node.ty}
              textAnchor={node.anchor}
              fontSize="12.5"
              fontWeight="700"
              fill="#1B2A4A"
            >
              {node.label}
            </text>
          </g>
        ))}
      </svg>
    </div>

    <div className="text-[11px] text-[#64748B] text-right -mt-2">
      Illustrative map, not to scale
    </div>

    {/* 4 Metric Tiles */}
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
      {[
        { num: '4', label: 'Sacred Dhams' },
        { num: '5', label: 'Holy Prayags' },
        { num: '9', label: 'Night Stays' },
        { num: '9 + 9', label: 'Breakfasts + Dinners' },
      ].map((stat) => (
        <div
          key={stat.label}
          className="p-4 rounded-2xl bg-[#F5F2ED] border border-[#E6E2D3] text-center space-y-0.5"
        >
          <div className="text-2xl sm:text-3xl font-serif font-bold text-[#1B2A4A] tabular-nums">
            {stat.num}
          </div>
          <div className="text-[11px] font-semibold text-[#5A5A40]">
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  </div>
);

/* -------------------------------------------------------------------------- */
/*  3. Brief Itinerary Table (Page 4)                                         */
/* -------------------------------------------------------------------------- */
export const CharDhamBriefItinerarySection: React.FC<{
  onJumpToDay?: (day: number) => void;
}> = ({ onJumpToDay }) => (
  <div className="p-6 sm:p-8 rounded-[28px] bg-white border border-[#E6E2D3] space-y-5 shadow-2xs">
    <div>
      <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#B45309]">
        Route Plan
      </div>
      <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#1B2A4A]">
        Brief Itinerary (Day 0 to Day 10)
      </h3>
    </div>

    <div className="space-y-2">
      {CHAR_DHAM_BRIEF_ITINERARY.map((item) => (
        <button
          key={item.day}
          type="button"
          onClick={() => onJumpToDay?.(Number(item.day))}
          className="w-full text-left flex items-center gap-3 sm:gap-4 p-3 rounded-2xl bg-[#F5F2ED] hover:bg-amber-50 border border-[#E6E2D3] hover:border-amber-300 transition-colors cursor-pointer"
        >
          <span className="h-9 w-9 rounded-full bg-[#1B2A4A] text-[#F5C563] font-bold text-xs flex items-center justify-center shrink-0 tabular-nums">
            {item.day}
          </span>
          <div className="min-w-0 flex-1">
            <div className="font-serif font-bold text-sm text-[#1B2A4A]">{item.title}</div>
            <div className="text-xs text-[#5A5A40] truncate">{item.desc}</div>
          </div>
        </button>
      ))}
    </div>
  </div>
);

/* -------------------------------------------------------------------------- */
/*  4. Kedarnath 5-Stop Trek Route Banner (Page 8)                            */
/* -------------------------------------------------------------------------- */
export const CharDhamKedarnathTrekBanner: React.FC = () => (
  <div className="rounded-2xl bg-[#18181B] border-b-4 border-[#F5C563] p-4 sm:p-5 space-y-3 text-white">
    <div className="flex items-center justify-between gap-2">
      <div className="text-xs font-bold uppercase tracking-wider text-[#F5C563] flex items-center gap-1.5">
        <Footprints size={14} />
        <span>Kedarnath Trek Route</span>
      </div>
      <span className="text-[11px] text-slate-300 tabular-nums">
        approx. 16 to 18 km one way
      </span>
    </div>
    <div className="grid grid-cols-5 gap-2 relative pt-1">
      {KEDARNATH_TREK_STOPS.map((stop, idx) => (
        <div key={stop.num} className="flex flex-col items-center text-center gap-2 relative">
          {idx < KEDARNATH_TREK_STOPS.length - 1 && (
            <div className="hidden sm:block absolute top-4 left-[55%] w-[90%] h-[2px] bg-[#F5C563]/40" />
          )}
          <span className="h-8 w-8 rounded-full bg-[#FBBF24] text-[#18181B] font-bold text-xs flex items-center justify-center relative z-10 tabular-nums">
            {stop.num}
          </span>
          <span className="text-[10px] sm:text-[11px] font-bold text-white leading-tight">
            {stop.name}
          </span>
        </div>
      ))}
    </div>
  </div>
);

/* -------------------------------------------------------------------------- */
/*  5. Trek Preparation & Good to Know (Pages 9 & 11)                         */
/* -------------------------------------------------------------------------- */
export const CharDhamTrekPrepAndGoodToKnow: React.FC = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    <div className="p-6 rounded-[24px] bg-[#FAF6EF] border border-[#E6E2D3] border-t-4 border-t-[#D97706] space-y-3">
      <h4 className="text-lg font-serif font-bold text-[#1B2A4A] flex items-center gap-2">
        <HeartPulse size={18} className="text-[#D97706]" />
        <span>Trek Preparation</span>
      </h4>
      <ul className="space-y-2 text-xs text-[#475569] leading-relaxed">
        {CHAR_DHAM_TREK_PREP.map((item, i) => (
          <li key={i} className="flex items-start gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D97706] mt-1.5 shrink-0" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>

    <div className="p-6 rounded-[24px] bg-[#FAF6EF] border border-[#E6E2D3] border-t-4 border-t-[#1B2A4A] space-y-3">
      <h4 className="text-lg font-serif font-bold text-[#1B2A4A] flex items-center gap-2">
        <Info size={18} className="text-[#1B2A4A]" />
        <span>Good to Know</span>
      </h4>
      <ul className="space-y-2 text-xs text-[#475569] leading-relaxed">
        {CHAR_DHAM_GOOD_TO_KNOW.map((item, i) => (
          <li key={i} className="flex items-start gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D97706] mt-1.5 shrink-0" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

/* -------------------------------------------------------------------------- */
/*  6. Transit Connectivity & Timings (Page 12)                               */
/* -------------------------------------------------------------------------- */
export const CharDhamTransitSection: React.FC = () => (
  <div className="p-6 sm:p-8 rounded-[28px] bg-white border border-[#E6E2D3] space-y-5 shadow-2xs">
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
      <div>
        <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#B45309]">
          Nearest Arrival Hubs
        </div>
        <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#1B2A4A]">
          Transit Connectivity & Timings
        </h3>
      </div>
      <div className="text-xs text-[#64748B]">Tour reporting schedule</div>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div className="p-4 rounded-2xl bg-[#FAF6EF] border border-[#E6E2D3] flex items-start gap-3">
        <span className="p-2.5 rounded-xl bg-white border border-[#E6E2D3] text-[#1B2A4A] shrink-0">
          <Train size={18} />
        </span>
        <div>
          <div className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
            Nearest Railway Station
          </div>
          <div className="font-bold text-sm text-[#1B2A4A] mt-0.5">
            Haridwar Junction (HW) or Dehradun (DDN)
          </div>
        </div>
      </div>

      <div className="p-4 rounded-2xl bg-[#FAF6EF] border border-[#E6E2D3] flex items-start gap-3">
        <span className="p-2.5 rounded-xl bg-white border border-[#E6E2D3] text-[#1B2A4A] shrink-0">
          <Plane size={18} />
        </span>
        <div>
          <div className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
            Nearest Airport
          </div>
          <div className="font-bold text-sm text-[#1B2A4A] mt-0.5">
            Jolly Grant Airport, Dehradun (DED)
          </div>
        </div>
      </div>

      <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-300 flex items-start gap-3">
        <span className="p-2.5 rounded-xl bg-[#F5C563] text-[#1B2A4A] shrink-0">
          <Clock size={18} />
        </span>
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#92400E]">
              Pickup Time & Point
            </span>
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-[#1B2A4A] text-[#F5C563] tabular-nums">
              6:00 AM
            </span>
          </div>
          <div className="font-bold text-sm text-[#1B2A4A]">Haridwar / Dehradun</div>
          <p className="text-[11px] text-[#475569] leading-snug">
            Haridwar Railway Station or Dehradun Airport, 6:00 AM on Day 1. The driver's details are shared 24 hours before departure.
          </p>
        </div>
      </div>

      <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-300 flex items-start gap-3">
        <span className="p-2.5 rounded-xl bg-[#F5C563] text-[#1B2A4A] shrink-0">
          <Flag size={18} />
        </span>
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#92400E]">
              Drop Time & Point
            </span>
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-[#1B2A4A] text-[#F5C563] tabular-nums">
              6:00 PM
            </span>
          </div>
          <div className="font-bold text-sm text-[#1B2A4A]">Haridwar / Dehradun</div>
          <p className="text-[11px] text-[#475569] leading-snug">
            Haridwar or Dehradun, around 5:00 to 7:00 PM on Day 10. Please book onward travel after 9:00 PM.
          </p>
        </div>
      </div>
    </div>
  </div>
);

/* -------------------------------------------------------------------------- */
/*  7. 2027 Fixed Batches Section (Pages 2 & 13)                              */
/* -------------------------------------------------------------------------- */
export const CharDhamBatchesSection: React.FC<{
  onReserveBatch: (label: string) => void;
}> = ({ onReserveBatch }) => (
  <div className="p-6 sm:p-8 rounded-[28px] bg-white border border-[#E6E2D3] space-y-6 shadow-2xs">
    <div className="rounded-2xl bg-[#1B2A4A] text-white p-6 sm:p-7 text-center space-y-2">
      <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#F5C563]">
        Char Dham Yatra 2027 · Fixed Departures
      </div>
      <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#F5C563]">
        Price on Request
      </h3>
      <p className="text-xs sm:text-sm text-slate-200 max-w-xl mx-auto">
        4 scheduled group batches in May & June 2027 · Reserve your seat with <strong className="text-white">₹3,000 per person</strong> (non-refundable booking amount)
      </p>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {CHAR_DHAM_BATCHES_2027.map((batch) => (
        <div
          key={batch.code}
          className="p-5 rounded-2xl bg-[#FAF6EF] border border-[#E6E2D3] hover:border-amber-400 transition-colors flex flex-col justify-between gap-4"
        >
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider">
              <span className="text-[#B45309]">{batch.month}</span>
              <span className="font-mono text-[#1B2A4A]">{batch.code}</span>
            </div>
            <div className="text-lg font-serif font-bold text-[#1B2A4A] tabular-nums">
              {batch.startDate} – {batch.endDate}
            </div>
            <div className="text-xs text-[#5A5A40]">
              10 Days / 9 Nights · Haridwar to Haridwar · {batch.note}
            </div>
          </div>
          <button
            type="button"
            onClick={() => onReserveBatch(`${batch.startDate} (${batch.code})`)}
            className="w-full py-2.5 rounded-full bg-[#1B2A4A] hover:bg-[#B45309] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
          >
            Request Price & Reserve Seat
          </button>
        </div>
      ))}
    </div>
  </div>
);

/* -------------------------------------------------------------------------- */
/*  8. Char Dham Registration Guide (Page 14)                                 */
/* -------------------------------------------------------------------------- */
export const CharDhamRegistrationSection: React.FC = () => (
  <div className="space-y-6">
    {/* Dark Navy Hero Header */}
    <div className="rounded-[28px] bg-[#18181B] text-white p-6 sm:p-8 space-y-2 shadow-md">
      <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#F5C563]">
        Yatra Registration · Compulsory
      </div>
      <h3 className="text-2xl sm:text-3xl font-serif font-bold">
        Char Dham Registration Guide
      </h3>
      <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-2xl">
        Registration is <strong className="text-[#F5C563]">100% free</strong> and required by the Uttarakhand government for your safety. You <strong className="text-[#F5C563]">cannot enter the temples</strong> without your <strong className="text-[#F5C563]">Yatra Registration Letter (QR code)</strong>. Every yatri in the group must be registered.
      </p>
    </div>

    {/* Step 1: Pick a method */}
    <div className="p-6 sm:p-8 rounded-[28px] bg-white border border-[#E6E2D3] space-y-5 shadow-2xs">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <h4 className="text-lg font-serif font-bold text-[#1B2A4A] flex items-center gap-2">
          <span className="h-6 w-1 bg-[#D97706] rounded-full inline-block" />
          <span>Step 1 · Pick a method</span>
        </h4>
        <span className="text-xs text-[#5A5A40]">
          Govt toll-free: <strong className="text-[#1B2A4A] tabular-nums">0135-1364</strong>
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* WhatsApp */}
        <div className="p-5 rounded-2xl bg-[#FAF6EF] border border-[#E6E2D3] border-t-4 border-t-[#D97706] flex flex-col justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-serif font-bold text-base text-[#1B2A4A]">WhatsApp</span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#B45309]">Easiest</span>
            </div>
            <p className="text-xs text-[#475569] leading-relaxed">
              Send <strong className="text-[#1B2A4A]">“YATRA”</strong> to{' '}
              <strong className="text-[#1B2A4A] tabular-nums">+91 83948 33833</strong> and follow the steps in the chat.
            </p>
          </div>
          <div className="flex flex-col items-center gap-2 pt-1">
            <div className="p-2.5 bg-white rounded-xl border border-[#E6E2D3]">
              <QRCodeSVG value="https://wa.me/918394833833?text=YATRA" size={110} level="M" />
            </div>
            <a
              href="https://wa.me/918394833833?text=YATRA"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] font-bold text-[#0F766E] hover:underline flex items-center gap-1"
            >
              <WhatsAppIcon size={12} />
              <span>Scan or click to open WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Mobile App */}
        <div className="p-5 rounded-2xl bg-[#FAF6EF] border border-[#E6E2D3] border-t-4 border-t-[#1B2A4A] flex flex-col justify-between gap-4">
          <div className="space-y-1.5">
            <div className="font-serif font-bold text-base text-[#1B2A4A] flex items-center gap-2">
              <Smartphone size={16} className="text-[#1B2A4A]" />
              <span>Mobile App</span>
            </div>
            <p className="text-xs text-[#475569] leading-relaxed">
              Download <strong className="text-[#1B2A4A]">“Tourist Care Uttarakhand”</strong> from the Google Play Store or Apple App Store, then register with your mobile number.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-white border border-[#E6E2D3] text-[11px] text-[#5A5A40]">
            Available on <strong className="text-[#1B2A4A]">Android & iOS</strong>. Keep your registered mobile number active for OTP verification.
          </div>
        </div>

        {/* Website */}
        <div className="p-5 rounded-2xl bg-[#FAF6EF] border border-[#E6E2D3] border-t-4 border-t-[#1B2A4A] flex flex-col justify-between gap-4">
          <div className="space-y-1.5">
            <div className="font-serif font-bold text-base text-[#1B2A4A] flex items-center gap-2">
              <Globe size={16} className="text-[#1B2A4A]" />
              <span>Website</span>
            </div>
            <p className="text-xs text-[#475569] leading-relaxed break-words">
              Visit{' '}
              <a
                href="https://registrationandtouristcare.uk.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#1B2A4A] underline hover:text-[#B45309]"
              >
                registrationandtouristcare.uk.gov.in
              </a>{' '}
              and click <strong className="text-[#1B2A4A]">Login / Register</strong>.
            </p>
          </div>
          <div className="flex flex-col items-center gap-2 pt-1">
            <div className="p-2.5 bg-white rounded-xl border border-[#E6E2D3]">
              <QRCodeSVG value="https://registrationandtouristcare.uk.gov.in" size={110} level="M" />
            </div>
            <a
              href="https://registrationandtouristcare.uk.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] font-bold text-[#1B2A4A] hover:text-[#B45309] underline"
            >
              Scan or open official website
            </a>
          </div>
        </div>
      </div>

      {/* Step 2 */}
      <div className="space-y-3 pt-3">
        <h4 className="text-lg font-serif font-bold text-[#1B2A4A] flex items-center gap-2">
          <span className="h-6 w-1 bg-[#D97706] rounded-full inline-block" />
          <span>Step 2 · Complete your registration</span>
        </h4>
        <div className="rounded-2xl border border-[#E6E2D3] overflow-hidden divide-y divide-[#E6E2D3] text-xs">
          {[
            { k: 'Have IDs ready', v: 'Photo ID', d: 'Aadhaar card, Voter ID or Passport' },
            { k: 'Phone OTP', v: 'Phone', d: 'Keep your mobile ready for the OTP (code)' },
            { k: 'Travel dates', v: 'Your batch', d: 'Enter the dates of your Gotrek batch – 8 May, 20 May, 10 June or 20 June 2027' },
            { k: 'Health check', v: 'Declaration', d: 'Tell them if you have any heart or breathing issues' },
            { k: 'Get your pass', v: 'QR code', d: 'Download the Yatra Registration Letter with the QR code' },
          ].map((row) => (
            <div key={row.k} className="grid grid-cols-1 sm:grid-cols-[150px_120px_1fr] bg-white">
              <div className="px-4 py-3 bg-[#F5F2ED] font-bold text-[#1B2A4A] sm:border-r border-[#E6E2D3]">
                {row.k}
              </div>
              <div className="px-4 py-2 sm:py-3 font-semibold text-[#B45309] sm:border-r border-[#E6E2D3]">
                {row.v}
              </div>
              <div className="px-4 py-2 sm:py-3 text-[#475569]">{row.d}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Step 3 */}
      <div className="space-y-3 pt-3">
        <h4 className="text-lg font-serif font-bold text-[#1B2A4A] flex items-center gap-2">
          <span className="h-6 w-1 bg-[#D97706] rounded-full inline-block" />
          <span>Step 3 · Carry it on the yatra</span>
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { title: 'Photo on phone', text: 'Save a photo of your QR code on your phone.' },
            { title: 'Printed copy', text: 'Carry a printed paper copy too – networks are weak in the hills.' },
            { title: 'Original ID', text: 'Keep the same photo ID you used for registration.' },
            { title: 'Checkpoints', text: 'Officers scan the QR at different stops and at the Dhams.' },
          ].map((card) => (
            <div
              key={card.title}
              className="p-4 rounded-2xl bg-[#FAF6EF] border border-[#E6E2D3] border-t-2 border-t-[#D97706] space-y-1"
            >
              <div className="font-bold text-xs text-[#1B2A4A]">{card.title}</div>
              <p className="text-[11px] text-[#475569] leading-snug">{card.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Share with Gotrek */}
      <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 text-xs text-[#1B2A4A]">
        <strong>Share with Gotrek:</strong> once registered, send a copy of every yatri's Yatra Registration Letter to your Gotrek travel advisor on WhatsApp, so we can match it with your booking.
      </div>

      {/* Free registration warning */}
      <div className="p-4 rounded-2xl bg-[#18181B] text-white text-xs leading-relaxed">
        <strong className="text-[#F5C563]">Registration is free.</strong> Use only the official WhatsApp number, app or website above. Do not pay anyone for a “registration pass”. Questions? Call Gotrek at{' '}
        <a href="tel:+917248285767" className="text-[#F5C563] font-bold hover:underline tabular-nums">
          +91 7248285767
        </a>.
      </div>
    </div>
  </div>
);

/* -------------------------------------------------------------------------- */
/*  9. Payment & Booking Section (Page 13)                                    */
/* -------------------------------------------------------------------------- */
export const CharDhamPaymentSection: React.FC<{
  onOpenRazorpay: () => void;
  onOpenWhatsApp: () => void;
}> = ({ onOpenRazorpay, onOpenWhatsApp }) => {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = (val: string, label: string) => {
    navigator.clipboard?.writeText(val).catch(() => {});
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 1800);
  };

  return (
    <div className="space-y-6">
      {/* Starting Price & Quick Contact banner */}
      <div className="rounded-[28px] bg-[#18181B] text-white p-7 sm:p-9 text-center space-y-3 shadow-md">
        <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-300">
          Official 2027 Rate List · Per Person
        </div>
        <div className="flex flex-wrap items-baseline justify-center gap-2.5">
          <span className="text-3xl sm:text-5xl font-serif font-bold text-[#F5C563] tabular-nums">
            From ₹19,999
          </span>
          <span className="text-sm sm:text-base font-bold text-white">+ 5% GST</span>
        </div>
        <p className="text-xs sm:text-sm text-slate-200">
          2027 batches: <strong className="text-white">8 May · 20 May · 10 June · 20 June</strong> · Booking amount: <strong className="text-[#F5C563]">₹3,000 per person</strong>
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={onOpenWhatsApp}
            className="px-6 py-2.5 rounded-full bg-[#F5C563] hover:bg-amber-400 text-[#18181B] font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-colors cursor-pointer"
          >
            <WhatsAppIcon size={15} />
            <span>WhatsApp</span>
          </button>
          <a
            href="tel:+917248285767"
            className="px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-colors"
          >
            <Phone size={14} />
            <span>Call Us</span>
          </a>
        </div>
      </div>

      {/* Vehicle-wise Official Rate Matrix */}
      <div className="p-6 sm:p-8 rounded-[28px] bg-white border border-[#E6E2D3] space-y-4 shadow-2xs">
        <div>
          <h3 className="text-xl font-serif font-bold text-[#1B2A4A]">Vehicle-Wise Rate List (2027)</h3>
          <p className="text-xs text-[#5A5A40] mt-0.5">
            Select your vehicle to compare Comfort, Elite &amp; Luxury per-person tariffs. Click any rate to inquire.
          </p>
        </div>
        <CharDhamRateTable2027
          compact
          onSelectRate={(summary) => {
            const msg = encodeURIComponent(`Hello GoTrek Team, I would like to book ${summary}. Please confirm batch availability.`);
            window.open(`https://wa.me/917248285767?text=${msg}`, '_blank');
          }}
        />
      </div>

      {/* Bank Details + QRs */}
      <div className="p-6 sm:p-8 rounded-[28px] bg-white border border-[#E6E2D3] space-y-6 shadow-2xs">
        <h3 className="text-xl font-serif font-bold text-[#1B2A4A]">Bank Details</h3>

        <div className="grid grid-cols-1 md:grid-cols-[1.25fr_0.95fr] gap-6 items-start">
          <div className="rounded-2xl border border-[#E6E2D3] overflow-hidden divide-y divide-[#E6E2D3] text-xs sm:text-sm">
            {[
              { label: 'Name', value: 'Gotrek travels', copy: false },
              { label: 'Account No.', value: '32010210001066', copy: true },
              { label: 'IFSC Code', value: 'UCBA0003201', copy: true },
              { label: 'Bank', value: 'UCO Bank, Pithoragarh', copy: false },
              { label: 'UPI ID', value: 'mailgotrek@okaxis', copy: true },
            ].map((row) => (
              <div key={row.label} className="grid grid-cols-[120px_1fr] bg-white">
                <div className="px-4 py-3 bg-[#F5F2ED] font-bold text-[#1B2A4A] border-r border-[#E6E2D3] text-xs">
                  {row.label}
                </div>
                <div className="px-4 py-3 flex items-center justify-between gap-2 text-[#1B2A4A] font-medium">
                  <span className={row.copy ? 'font-mono text-xs sm:text-sm' : 'text-xs sm:text-sm'}>
                    {row.value}
                  </span>
                  {row.copy && (
                    <button
                      type="button"
                      onClick={() => handleCopy(row.value, row.label)}
                      className="text-[11px] font-bold text-[#B45309] hover:text-[#1B2A4A] flex items-center gap-1 cursor-pointer shrink-0"
                    >
                      {copiedField === row.label ? <Check size={13} /> : <Copy size={13} />}
                      <span>{copiedField === row.label ? 'Copied' : 'Copy'}</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-1 gap-4">
            <div className="p-4 rounded-2xl bg-[#FAF6EF] border border-[#E6E2D3] flex items-center gap-4">
              <div className="p-2 bg-white rounded-xl border border-[#E6E2D3] shrink-0">
                <QRCodeSVG
                  value="upi://pay?pa=mailgotrek@okaxis&pn=Gotrek%20Travels&am=3000&cu=INR&tn=Char%20Dham%202027%20Booking"
                  size={84}
                  level="M"
                />
              </div>
              <div className="min-w-0">
                <div className="font-bold text-sm text-[#1B2A4A]">UPI</div>
                <div className="text-[11px] text-[#5A5A40]">Scan with any UPI app</div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAF6EF] border border-[#E6E2D3] flex items-center gap-4">
              <div className="p-2 bg-white rounded-xl border border-[#E6E2D3] shrink-0">
                <QRCodeSVG
                  value="https://razorpay.me/@gotrektravels"
                  size={84}
                  level="M"
                />
              </div>
              <div className="min-w-0 space-y-1">
                <div className="font-bold text-sm text-[#1B2A4A]">Razorpay</div>
                <div className="text-[11px] text-[#5A5A40]">Card / UPI / Net Banking</div>
                <button
                  type="button"
                  onClick={onOpenRazorpay}
                  className="text-[11px] font-bold text-[#B45309] hover:underline cursor-pointer"
                >
                  Pay ₹3,000 online →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* How to Book */}
        <div className="space-y-3 pt-2">
          <h4 className="text-lg font-serif font-bold text-[#1B2A4A]">How to Book</h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                title: '1. Contact Us',
                desc: 'Share your travel date and number of travellers by call, WhatsApp or email.',
              },
              {
                title: '2. Make Payment',
                desc: 'Pay ₹3,000 per person by bank transfer, UPI or Razorpay to book your seat.',
              },
              {
                title: '3. Send Documents',
                desc: 'Share Aadhaar card, passport-size photo and medical details (if any).',
              },
            ].map((step) => (
              <div
                key={step.title}
                className="p-4 rounded-2xl bg-[#FAF6EF] border border-[#E6E2D3] border-t-4 border-t-[#D97706] space-y-1"
              >
                <div className="font-bold text-sm text-[#1B2A4A]">{step.title}</div>
                <p className="text-xs text-[#475569] leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  10. Terms & Conditions (Page 15)                                          */
/* -------------------------------------------------------------------------- */
export const CharDhamTermsSection: React.FC = () => (
  <div className="p-6 sm:p-8 rounded-[28px] bg-white border border-[#E6E2D3] space-y-5 shadow-2xs">
    <div>
      <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#B45309]">
        Please Read Carefully
      </div>
      <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#1B2A4A]">
        Terms & Conditions
      </h3>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {CHAR_DHAM_TERMS.map((clause) => (
        <div
          key={clause.num}
          className="p-4 rounded-2xl bg-[#FAF6EF] border border-[#E6E2D3] space-y-2"
        >
          <h4 className="font-serif font-bold text-sm text-[#1B2A4A]">
            {clause.num}. {clause.title}
          </h4>
          <ul className="space-y-1.5 text-xs text-[#475569] leading-relaxed">
            {clause.points.map((pt, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D97706] mt-1.5 shrink-0" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>

    <p className="text-[11px] text-[#64748B] italic pt-1">
      This is a summary. The full Gotrek travels Terms & Conditions apply to every booking.
    </p>
  </div>
);
