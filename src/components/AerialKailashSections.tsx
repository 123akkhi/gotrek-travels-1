import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  ArrowRight,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  CreditCard,
  FileText,
  Flame,
  HeartPulse,
  MapPin,
  Phone,
  Plane,
  ShieldCheck,
  Star,
  Users,
  Utensils,
  Wallet,
  Clock,
  AlertCircle
} from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

const BANK_DETAILS = {
  accountName: 'Gotrek Pvt Ltd',
  accountNumber: '32010210001271',
  ifsc: 'UCBA0003201',
  bank: 'UCO Bank, Pithoragarh',
  upiId: 'mailgotrek@okaxis',
  bookingAmount: '₹8,001'
};

const KEY_INFO_ROWS = [
  { label: 'Arrival / Departure', value: 'Lucknow to Lucknow' },
  { label: 'Duration', value: '2 Nights / 3 Days' },
  { label: 'Trip Type', value: 'Group tour · 25+ yatris' },
  { label: 'Route', value: 'Lucknow · Nepalgunj · Aerial darshan flight · Nepalgunj · Lucknow' },
  { label: 'Darshan Flight', value: 'About 1 hour, from Nepalgunj Airport' },
  { label: 'Transportation', value: 'By road Lucknow – Nepalgunj – Lucknow + airport transfers' },
  { label: 'Accommodation', value: 'Deluxe hotel, Nepalgunj (2 nights)' },
  { label: 'Meals', value: 'All meals – breakfast, lunch, dinner' },
  { label: 'Documents', value: 'Original Aadhaar card, Voter ID, passport-size photo' }
];

const BRIEF_DAYS = [
  {
    day: 1,
    title: 'Lucknow to Nepalgunj · Hawan at Bageshwari Temple',
    meta: 'Drive ~4–5 hrs · Group hawan pooja · Overnight Nepalgunj'
  },
  {
    day: 2,
    title: 'Kailash aerial darshan by flight · Local temple tour',
    meta: '~1 hr flight · Panditji on board · Overnight Nepalgunj'
  },
  {
    day: 3,
    title: 'Nepalgunj to Lucknow · Tour ends',
    meta: 'Breakfast · Drive ~4–5 hrs · Drop at set point in Lucknow'
  }
];

const VERIFIED_CREDENTIALS = [
  {
    title: 'UTDB Registered Tour Operator',
    detail: 'Uttarakhand Tourism · Domestic Tour Operator · Issued 09-04-2026',
    code: 'UTTR/PITHORAGARH/04-2026/450066'
  },
  {
    title: 'MSME (Udyam) Registered',
    detail: 'Government of India · Micro · Registered 17-09-2025',
    code: 'UDYAM-UK-09-0011014'
  },
  {
    title: 'GST Registered',
    detail: 'Trade name Gotrek Travels (Regular) · 21-01-2026',
    code: 'GSTIN 05CEQPB8319P1ZX'
  },
  {
    title: 'Secure Payments',
    detail: 'Only to the company account',
    code: 'Gotrek Pvt Ltd · UCO Bank'
  }
];

const ON_YOUR_YATRA = [
  {
    icon: Plane,
    title: 'Aerial darshan flight',
    desc: 'About one hour over Mt. Kailash and Lake Mansarovar'
  },
  {
    icon: Star,
    title: 'Panditji on board',
    desc: 'Shiv Chalisa and bhajans during the darshan flight'
  },
  {
    icon: Flame,
    title: 'Hawan pooja',
    desc: 'Group hawan at the Bageshwari Temple, Nepalgunj'
  },
  {
    icon: Users,
    title: 'Tour leader',
    desc: 'Travels with the group from Lucknow and back'
  },
  {
    icon: Utensils,
    title: 'All meals',
    desc: 'Breakfast, lunch and dinner throughout the tour'
  },
  {
    icon: Camera,
    title: 'Reels & photos',
    desc: 'We capture your yatra moments – group photos and reels'
  }
];

const GOOD_TO_KNOW = [
  {
    icon: Plane,
    title: 'Darshan Flight',
    desc: 'The flight depends on weather and air-traffic clearance on the day. Timings may change for your safety.'
  },
  {
    icon: Star,
    title: 'Window Seats',
    desc: 'Window seats give the best view of Mt. Kailash and are limited — ask the team when you book.'
  },
  {
    icon: FileText,
    title: 'Documents',
    desc: 'Carry your original Aadhaar card and Voter ID, plus passport-size photos, for the Nepal border and the flight.'
  },
  {
    icon: HeartPulse,
    title: 'Health',
    desc: 'No trek or high-altitude stay is involved. Carry your regular medicines and tell the tour leader about any health condition.'
  },
  {
    icon: Wallet,
    title: 'Cash & Network',
    desc: 'Carry some cash for personal expenses. Indian mobile networks may not work in Nepal.'
  },
  {
    icon: Clock,
    title: 'Travel Time',
    desc: 'Lucknow – Nepalgunj is about 4–5 hours by road each way. Plan your onward travel from Lucknow accordingly.'
  }
];

const THINGS_TO_CARRY = [
  'Original Aadhaar card, Voter ID and passport-size photos',
  'Light jacket or shawl for the flight',
  'Personal medicines with prescription',
  'Pooja items you wish to carry for the hawan',
  'Comfortable clothes and walking shoes',
  'Phone charger and power bank'
];

const POLICIES: { id: number; title: string; points: string[] }[] = [
  {
    id: 1,
    title: '1. Booking & Payment',
    points: [
      'How to Book: Bookings can be made via www.gotrektravels.com, emailing support@gotrektravels.com, or calling +91 7248235767 / 7248285767.',
      'Booking Amount: A non-refundable booking amount of ₹8,001 per person, along with a copy of the Aadhaar card, Voter ID and a passport-size photo, is required to confirm your seat. Your seat is secured only after confirmation from our team.',
      'Balance Payment: The remaining amount must be paid at least 7 days before the trip. For bookings made within 15 days of departure, full payment is required immediately.',
      'Seats: Window and non-window seats are allotted at the time of booking, subject to availability.'
    ]
  },
  {
    id: 2,
    title: '2. Cancellations & Refunds',
    points: [
      'All cancellations by participants must be emailed to us. Refund depends on the date we receive your email.',
      '30+ days before departure: loss of the ₹8,001 per person booking amount.',
      '20–30 days before departure: 50% refund.',
      '7–20 days before departure: 25% refund.',
      'Less than 7 days before departure: no refund. No refunds for no-shows or voluntary withdrawal after the trip begins.',
      'Cancellation by Gotrek Travels: If we cancel due to low bookings, safety or operational reasons, you receive a full refund of payments made to us. We are not responsible for personal expenses such as train or flight tickets to Lucknow.'
    ]
  },
  {
    id: 3,
    title: '3. Darshan Flight & Weather',
    points: [
      'The aerial darshan flight depends on weather, visibility and air-traffic clearance on the day.',
      'Flight timings may change, and the visibility of Mt. Kailash cannot be guaranteed.',
      'Delays or cancellations caused by weather, the airline or the authorities are beyond our control (see Force Majeure).'
    ]
  },
  {
    id: 4,
    title: '4. Documents & Border Rules',
    points: [
      'Carry your original Aadhaar card and Voter ID, plus passport-size photos, throughout the tour.',
      'Yatris must follow Indian and Nepal border and airport rules. Entry refused for missing documents is not refundable.'
    ]
  },
  {
    id: 5,
    title: '5. Health & Conduct',
    points: [
      'Tell us about any medical condition at the time of booking.',
      'Respect local customs, temple rules and fellow yatris. Disruptive behaviour may result in removal from the tour without refund.',
      "We reserve the right to deny participation to anyone deemed unfit or unsafe. The tour leader's decision is final."
    ]
  },
  {
    id: 6,
    title: '6. Risk & Limitation of Liability',
    points: [
      'Travel involves inherent risks. Our total liability is limited to the amount paid for your trip.',
      'We are not responsible for third-party services (e.g. airlines, hotels).'
    ]
  },
  {
    id: 7,
    title: '7. Force Majeure',
    points: [
      'Events beyond our control — natural disasters, bad weather, strikes, epidemics or government actions — constitute force majeure.',
      'In such cases, we are not liable for delays, losses or cancellations. We may offer credit or alternate dates, but refunds are not guaranteed.'
    ]
  },
  {
    id: 8,
    title: '8. Complaints & Grievances',
    points: [
      'During the trip: inform your tour leader immediately.',
      'After the trip: email unresolved complaints within 30 days. We will respond after a fair investigation.'
    ]
  },
  {
    id: 9,
    title: '9. Data Protection & Privacy',
    points: [
      'We collect personal data to plan logistics and ensure your safety.',
      'Your data is protected under the IT Act 2000 and the DPDP Act 2023.',
      'We do not share your data for marketing without your consent.'
    ]
  },
  {
    id: 10,
    title: '10. Governing Law & Jurisdiction',
    points: [
      'These Terms & Conditions are governed by Indian law. All disputes fall under the exclusive jurisdiction of the courts in Nainital, Uttarakhand.'
    ]
  },
  {
    id: 11,
    title: '11. Amendments',
    points: [
      'Gotrek Travels reserves the right to amend these terms at any time. Updated terms will be posted on our website.'
    ]
  }
];

export const AerialKailashKeyInfoSection: React.FC = () => (
  <section className="space-y-4">
    <div className="space-y-1">
      <p className="text-xs font-semibold tracking-wider text-amber-800">Trip at a Glance</p>
      <h3 className="text-2xl font-serif font-bold text-[#1E293B]">Key Information</h3>
    </div>

    <div className="rounded-[24px] overflow-hidden border border-[#E6E2D3] bg-white">
      <dl className="divide-y divide-[#E6E2D3]">
        {KEY_INFO_ROWS.map((row) => (
          <div
            key={row.label}
            className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 px-5 py-3.5 text-sm"
          >
            <dt className="sm:col-span-4 font-semibold text-[#1E293B] bg-[#FAF6EF] sm:bg-transparent px-2.5 py-1 sm:p-0 rounded-lg">
              {row.label}
            </dt>
            <dd className="sm:col-span-8 text-[#475569] tabular-nums px-2.5 sm:px-0">
              {row.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>

    <div className="p-4 sm:p-5 rounded-2xl bg-amber-50 border border-amber-200/80 text-sm text-[#3F2E05] flex items-start gap-3">
      <Plane size={18} className="text-amber-700 shrink-0 mt-0.5" />
      <p className="leading-relaxed">
        <strong>No trek and no high-altitude stay</strong> — you see <strong>Mt. Kailash</strong> and{' '}
        <strong>Lake Mansarovar</strong> from the aircraft, with Shiv Chalisa and devotional bhajans
        led by a Panditji on board.
      </p>
    </div>
  </section>
);

export const AerialKailashBriefItinerarySection: React.FC<{
  onJumpToDay: (day: number) => void;
}> = ({ onJumpToDay }) => (
  <section className="space-y-4">
    <div className="flex items-end justify-between gap-4">
      <div className="space-y-1">
        <p className="text-xs font-semibold tracking-wider text-amber-800">Route Plan</p>
        <h3 className="text-2xl font-serif font-bold text-[#1E293B]">Brief Itinerary</h3>
      </div>
      <span className="text-xs text-[#64748B] hidden sm:inline">Tap any day for full details</span>
    </div>

    <div className="space-y-3">
      {BRIEF_DAYS.map((item) => (
        <button
          key={item.day}
          type="button"
          onClick={() => onJumpToDay(item.day)}
          className="w-full text-left p-4 sm:p-5 rounded-2xl bg-white hover:bg-[#FAF6EF] border border-[#E6E2D3] hover:border-amber-300 transition-colors flex items-center justify-between gap-4 cursor-pointer group"
        >
          <div className="flex items-center gap-4 min-w-0">
            <span className="w-10 h-10 rounded-full bg-[#1B2A4A] text-amber-300 font-bold text-sm tabular-nums flex items-center justify-center shrink-0">
              {item.day}
            </span>
            <div className="min-w-0">
              <div className="text-xs font-semibold text-amber-800 tabular-nums">
                Day {item.day}
              </div>
              <div className="text-sm sm:text-base font-bold text-[#1E293B] leading-snug">
                {item.title}
              </div>
              <div className="text-xs text-[#64748B] pt-0.5">{item.meta}</div>
            </div>
          </div>
          <ArrowRight
            size={16}
            className="text-[#94A3B8] group-hover:text-amber-700 group-hover:translate-x-0.5 transition-all shrink-0"
          />
        </button>
      ))}
    </div>
  </section>
);

export const AerialKailashHighlightsSection: React.FC = () => (
  <section className="space-y-6">
    <div className="space-y-1">
      <p className="text-xs font-semibold tracking-wider text-amber-800">Travel with Confidence</p>
      <h3 className="text-2xl font-serif font-bold text-[#1E293B]">Why Gotrek Travels</h3>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {VERIFIED_CREDENTIALS.map((cred) => (
        <div
          key={cred.title}
          className="p-4 sm:p-5 rounded-2xl bg-[#111827] text-white space-y-1 border border-slate-800"
        >
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <ShieldCheck size={16} className="text-amber-400 shrink-0" />
            <span>{cred.title}</span>
          </div>
          <p className="text-xs text-slate-300">{cred.detail}</p>
          <p className="text-xs font-mono text-amber-300 pt-0.5 break-all">{cred.code}</p>
        </div>
      ))}
    </div>

    <div className="space-y-3 pt-1">
      <h4 className="text-lg font-serif font-bold text-[#1E293B]">On Your Yatra</h4>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {ON_YOUR_YATRA.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="p-4 rounded-2xl bg-[#FAF6EF] border border-[#E6E2D3] flex items-start gap-3"
            >
              <div className="w-9 h-9 rounded-xl bg-white border border-[#E6E2D3] text-amber-700 flex items-center justify-center shrink-0">
                <Icon size={17} />
              </div>
              <div className="space-y-0.5">
                <div className="text-sm font-bold text-[#1E293B]">{item.title}</div>
                <p className="text-xs text-[#475569] leading-relaxed">{item.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

export const AerialKailashGoodToKnowSection: React.FC = () => (
  <section className="space-y-6">
    <div className="space-y-1">
      <p className="text-xs font-semibold tracking-wider text-amber-800">Before You Go</p>
      <h3 className="text-2xl font-serif font-bold text-[#1E293B]">Good to Know</h3>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {GOOD_TO_KNOW.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.title}
            className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E6E2D3] flex items-start gap-3.5"
          >
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
              <Icon size={17} />
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-[#1E293B]">{item.title}</h4>
              <p className="text-xs text-[#475569] leading-relaxed">{item.desc}</p>
            </div>
          </div>
        );
      })}
    </div>

    <div className="p-5 sm:p-6 rounded-2xl bg-[#FAF6EF] border border-[#E6E2D3] space-y-3">
      <h4 className="text-base font-serif font-bold text-[#1E293B]">Things to Carry</h4>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#334155]">
        {THINGS_TO_CARRY.map((item) => (
          <div key={item} className="flex items-start gap-2">
            <CheckCircle2 size={15} className="text-amber-700 shrink-0 mt-0.5" />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const AerialKailashPaymentSection: React.FC<{
  onOpenRazorpay: () => void;
  onOpenWhatsApp: () => void;
}> = ({ onOpenRazorpay, onOpenWhatsApp }) => {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = (label: string, value: string) => {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopiedField(label);
    window.setTimeout(() => setCopiedField(null), 1800);
  };

  return (
    <section className="space-y-6">
      {/* Price on Request Card */}
      <div className="p-6 sm:p-8 rounded-[28px] bg-[#111827] text-white text-center space-y-3 border border-slate-800">
        <p className="text-xs font-semibold tracking-wider text-slate-300">Tour Cost</p>
        <h3 className="text-3xl sm:text-4xl font-serif font-bold text-amber-400">
          Price on Request
        </h3>
        <p className="text-xs sm:text-sm text-slate-300 tabular-nums">
          Window and non-window seat options · Booking amount{' '}
          <strong className="text-white">{BANK_DETAILS.bookingAmount} per person</strong>
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={onOpenWhatsApp}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-semibold text-sm flex items-center gap-2 transition-colors cursor-pointer"
          >
            <WhatsAppIcon size={16} />
            <span>WhatsApp for Price</span>
          </button>
          <a
            href="tel:+917248285767"
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm flex items-center gap-2 transition-colors"
          >
            <Phone size={15} />
            <span>+91 7248285767</span>
          </a>
          <button
            type="button"
            onClick={onOpenRazorpay}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm flex items-center gap-2 transition-colors cursor-pointer"
          >
            <CreditCard size={15} className="text-amber-300" />
            <span>Pay ₹8,001 Online</span>
          </button>
        </div>
      </div>

      {/* Bank Details + UPI QR */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        <div className="md:col-span-7 p-5 sm:p-6 rounded-2xl bg-white border border-[#E6E2D3] space-y-4">
          <h4 className="text-lg font-serif font-bold text-[#1E293B]">Official Bank Details</h4>
          <dl className="divide-y divide-[#E6E2D3] text-sm">
            {[
              { label: 'Account Name', value: BANK_DETAILS.accountName },
              { label: 'Account No.', value: BANK_DETAILS.accountNumber },
              { label: 'IFSC Code', value: BANK_DETAILS.ifsc },
              { label: 'Bank', value: BANK_DETAILS.bank },
              { label: 'UPI ID', value: BANK_DETAILS.upiId }
            ].map((row) => (
              <div
                key={row.label}
                className="py-2.5 flex items-center justify-between gap-3"
              >
                <div>
                  <dt className="text-[11px] font-medium text-[#64748B]">{row.label}</dt>
                  <dd className="font-semibold text-[#1E293B] font-mono tabular-nums">
                    {row.value}
                  </dd>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(row.label, row.value)}
                  className="px-2.5 py-1.5 rounded-lg bg-[#FAF6EF] hover:bg-amber-100 text-[#475569] text-xs font-medium flex items-center gap-1 transition-colors cursor-pointer shrink-0"
                >
                  {copiedField === row.label ? (
                    <>
                      <Check size={12} className="text-emerald-700" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={12} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            ))}
          </dl>
        </div>

        <div className="md:col-span-5 p-5 sm:p-6 rounded-2xl bg-[#FAF6EF] border border-[#E6E2D3] flex flex-col items-center justify-center text-center gap-3">
          <div className="p-3 bg-white rounded-2xl border border-[#E6E2D3]">
            <QRCodeSVG
              value={`upi://pay?pa=${BANK_DETAILS.upiId}&pn=Gotrek%20Pvt%20Ltd&am=8001&cu=INR&tn=Kailash%20Aerial%20Darshan`}
              size={148}
              level="M"
            />
          </div>
          <div className="space-y-0.5">
            <div className="text-xs font-bold text-[#1E293B]">
              Scan with any UPI app to pay ₹8,001
            </div>
            <div className="text-[11px] text-[#64748B] font-mono">{BANK_DETAILS.upiId}</div>
          </div>
        </div>
      </div>

      {/* How to Book (3 Steps) */}
      <div className="space-y-3">
        <h4 className="text-lg font-serif font-bold text-[#1E293B]">How to Book</h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            {
              step: 1,
              title: 'Contact Us',
              desc: 'Share your travel date and number of yatris by call, WhatsApp or email.'
            },
            {
              step: 2,
              title: 'Pay ₹8,001',
              desc: 'Pay ₹8,001 per person by bank transfer or UPI QR to reserve your seat.'
            },
            {
              step: 3,
              title: 'Send Documents',
              desc: 'Share Aadhaar card, Voter ID and a passport-size photo with the payment screenshot.'
            }
          ].map((s) => (
            <div
              key={s.step}
              className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E6E2D3] space-y-2"
            >
              <span className="w-8 h-8 rounded-full bg-[#1B2A4A] text-amber-300 text-xs font-bold tabular-nums flex items-center justify-center">
                {s.step}
              </span>
              <div className="text-sm font-bold text-[#1E293B]">{s.title}</div>
              <p className="text-xs text-[#475569] leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-950 flex items-start gap-2.5">
        <AlertCircle size={15} className="text-rose-700 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong>Note:</strong> UPI payments show the name <strong>Pawan Bisht</strong> (Gotrek
          founder). Always send the payment screenshot to the Gotrek team. Balance payment is due
          at least 7 days before departure (immediate full payment if booking within 15 days).
        </p>
      </div>

      <div className="p-4 rounded-2xl bg-[#FAF6EF] border border-[#E6E2D3] text-xs text-[#475569] flex flex-wrap items-center justify-between gap-2">
        <span className="flex items-center gap-1.5">
          <MapPin size={13} className="text-amber-700" />
          Chandrabhaga, SSB Road, Aincholi, Pithoragarh 262530
        </span>
        <span>+91 7248285767 · +91 7248235767 · booking@gotrektravels.com</span>
      </div>
    </section>
  );
};

export const AerialKailashTermsSection: React.FC = () => {
  const [openId, setOpenId] = useState<number | null>(1);

  return (
    <section className="space-y-4">
      <div className="space-y-1">
        <p className="text-xs font-semibold tracking-wider text-amber-800">Please Read Carefully</p>
        <h3 className="text-2xl font-serif font-bold text-[#1E293B]">Policies & Terms</h3>
      </div>

      <div className="rounded-2xl border border-[#E6E2D3] bg-white divide-y divide-[#E6E2D3] overflow-hidden">
        {POLICIES.map((section) => {
          const isOpen = openId === section.id;
          return (
            <div key={section.id}>
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : section.id)}
                className="w-full px-5 py-3.5 text-left flex items-center justify-between gap-3 hover:bg-[#FAF6EF] transition-colors cursor-pointer"
              >
                <span className="text-sm font-bold text-[#1E293B]">{section.title}</span>
                <ChevronDown
                  size={16}
                  className={`text-[#64748B] transition-transform shrink-0 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <ul className="px-5 pb-4 space-y-1.5 text-xs text-[#475569] leading-relaxed bg-[#FDFBF7]">
                  {section.points.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-amber-600 mt-0.5 shrink-0">•</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
