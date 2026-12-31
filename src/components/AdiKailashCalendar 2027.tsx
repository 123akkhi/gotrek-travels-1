import React, { useState } from 'react';
import { Calendar, Download, Phone, Sparkles } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

type DepartureType = 'dep' | 'popular' | 'long_wknd' | 'festival';

interface MonthConfig {
  id: string;
  title: string;
  departuresLabel: string;
  headerBg: string;
  startDow: number; // 0 = Sun ... 6 = Sat
  days: number;
  dates: Record<number, DepartureType>;
  festivalNote?: string;
}

const SEASON_MAY_JUNE: MonthConfig[] = [
  {
    id: 'may-2027',
    title: 'May 2027',
    departuresLabel: '16 departures',
    headerBg: 'bg-[#1B2A4A]',
    startDow: 6,
    days: 31,
    dates: {
      1: 'popular',
      3: 'dep',
      5: 'dep',
      7: 'popular',
      9: 'dep',
      11: 'dep',
      13: 'dep',
      15: 'long_wknd',
      17: 'dep',
      19: 'festival',
      21: 'long_wknd',
      23: 'dep',
      25: 'dep',
      27: 'dep',
      29: 'popular',
      31: 'dep',
    },
  },
  {
    id: 'june-2027',
    title: 'June 2027',
    departuresLabel: '15 departures',
    headerBg: 'bg-[#0D6E6E]',
    startDow: 2,
    days: 30,
    dates: {
      2: 'dep',
      4: 'popular',
      6: 'dep',
      8: 'dep',
      10: 'dep',
      12: 'long_wknd',
      14: 'festival',
      16: 'dep',
      18: 'dep',
      20: 'dep',
      22: 'dep',
      24: 'dep',
      26: 'popular',
      28: 'dep',
      30: 'dep',
    },
  },
];

const SEASON_SEP_NOV: MonthConfig[] = [
  {
    id: 'sep-2027',
    title: 'September 2027',
    departuresLabel: '11 departures',
    headerBg: 'bg-[#1B2A4A]',
    startDow: 3,
    days: 30,
    dates: {
      10: 'popular',
      12: 'dep',
      14: 'dep',
      16: 'dep',
      18: 'popular',
      20: 'dep',
      22: 'dep',
      24: 'dep',
      26: 'popular',
      28: 'dep',
      30: 'dep',
    },
  },
  {
    id: 'oct-2027',
    title: 'October 2027',
    departuresLabel: '15 departures',
    headerBg: 'bg-[#0D6E6E]',
    startDow: 5,
    days: 31,
    dates: {
      2: 'long_wknd',
      4: 'dep',
      6: 'dep',
      8: 'festival',
      10: 'dep',
      12: 'dep',
      14: 'dep',
      16: 'popular',
      18: 'dep',
      20: 'dep',
      22: 'popular',
      24: 'dep',
      26: 'dep',
      28: 'long_wknd',
      30: 'dep',
    },
  },
  {
    id: 'nov-2027',
    title: 'November 2027',
    departuresLabel: '8 departures',
    headerBg: 'bg-[#1B2A4A]',
    startDow: 1,
    days: 30,
    dates: {
      1: 'popular',
      3: 'dep',
      5: 'dep',
      7: 'dep',
      9: 'dep',
      11: 'dep',
      13: 'festival',
      15: 'dep',
    },
  },
];

interface HighlightRow {
  dot: string;
  date: string;
  desc: string;
}

const FESTIVALS_MAY_JUNE: HighlightRow[] = [
  { dot: 'bg-[#E67E22]', date: 'Sat, 1 May', desc: 'Labour Day weekend' },
  { dot: 'bg-[#0D6E6E]', date: '15 – 17 May', desc: 'Long weekend · Bakrid on Mon, 17 May*' },
  { dot: 'bg-[#6B3FA0]', date: 'Thu, 20 May', desc: 'Buddha Purnima · take Fri off for a 4-day break (20–23 May)' },
  { dot: 'bg-[#6B3FA0]', date: 'Sun, 13 Jun', desc: 'Ganga Dussehra' },
  { dot: 'bg-[#0D6E6E]', date: '12 – 15 Jun', desc: 'Long weekend · Muharram on Tue, 15 Jun* (1 day leave on Mon)' },
  { dot: 'bg-[#E67E22]', date: 'Mid-May – June', desc: 'School summer vacations — best time for family yatra' },
];

const FESTIVALS_SEP_NOV: HighlightRow[] = [
  { dot: 'bg-[#E67E22]', date: 'Fri, 10 Sep', desc: 'Season reopens · first departure' },
  { dot: 'bg-[#0D6E6E]', date: 'Sep – Oct', desc: 'Clear post-monsoon skies' },
  { dot: 'bg-[#0D6E6E]', date: 'Sat, 2 Oct', desc: 'Gandhi Jayanti weekend (2–3 Oct)' },
  { dot: 'bg-[#6B3FA0]', date: '1 – 9 Oct', desc: 'Navratri · Dussehra on Sat, 9 Oct' },
  { dot: 'bg-[#0D6E6E]', date: '29 – 31 Oct', desc: 'Diwali long weekend (Fri–Sun)' },
  { dot: 'bg-[#6B3FA0]', date: 'Thu, 4 Nov', desc: 'Chhath Puja' },
  { dot: 'bg-[#6B3FA0]', date: 'Sun, 14 Nov', desc: 'Guru Nanak Jayanti' },
  { dot: 'bg-[#E67E22]', date: 'Mon, 15 Nov', desc: 'Last departure of 2027' },
];

const DAYS_HEADER = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

const TYPE_META: Record<DepartureType, { label: string; circleClass: string; subClass: string; tagText: string }> = {
  dep: {
    label: 'DEP',
    circleClass: 'bg-[#FFF8EE] border-[1.75px] border-[#E67E22] text-[#1B2A4A]',
    subClass: 'text-[#8B5E2A]',
    tagText: 'Regular Departure',
  },
  popular: {
    label: 'POPULAR',
    circleClass: 'bg-[#E67E22] border border-[#E67E22] text-white shadow-xs',
    subClass: 'text-amber-50',
    tagText: 'Popular Date',
  },
  long_wknd: {
    label: 'LONG WKND',
    circleClass: 'bg-[#0D6E6E] border border-[#0D6E6E] text-white shadow-xs',
    subClass: 'text-teal-50',
    tagText: 'Long Weekend',
  },
  festival: {
    label: 'FESTIVAL',
    circleClass: 'bg-[#6B3FA0] border border-[#6B3FA0] text-white shadow-xs',
    subClass: 'text-purple-50',
    tagText: 'Festival Departure',
  },
};

interface SelectedDate {
  monthTitle: string;
  day: number;
  type: DepartureType;
}

interface AdiKailashCalendar2027Props {
  onReserveDate?: (label: string) => void;
}

const MonthCard: React.FC<{
  month: MonthConfig;
  selected: SelectedDate | null;
  onSelect: (date: SelectedDate) => void;
}> = ({ month, selected, onSelect }) => {
  const cells: Array<number | null> = [
    ...Array.from({ length: month.startDow }, () => null),
    ...Array.from({ length: month.days }, (_, i) => i + 1),
  ];

  return (
    <div className="rounded-2xl bg-white border border-[#E6E2D3] overflow-hidden shadow-2xs flex flex-col">
      <div className={`${month.headerBg} px-4 sm:px-5 py-3 flex items-center justify-between text-white`}>
        <h4 className="font-serif font-bold text-lg sm:text-xl tracking-tight">{month.title}</h4>
        <span className="text-[11px] sm:text-xs font-semibold text-[#F5C563] whitespace-nowrap">
          {month.departuresLabel}
        </span>
      </div>

      <div className="p-3 sm:p-4 flex-1">
        <div className="grid grid-cols-7 gap-1 mb-2">
          {DAYS_HEADER.map((d) => (
            <div key={d} className="text-center text-[10px] font-bold tracking-wider text-[#64748B]">
              {d}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-y-2 gap-x-1">
          {cells.map((day, idx) => {
            if (day === null) {
              return <div key={`empty-${idx}`} className="h-10 sm:h-11" />;
            }
            const depType = month.dates[day];
            if (!depType) {
              return (
                <div
                  key={day}
                  className="h-10 sm:h-11 flex items-center justify-center text-xs sm:text-[13px] font-medium text-[#64748B] tabular-nums"
                >
                  {day}
                </div>
              );
            }
            const meta = TYPE_META[depType];
            const isSelected = selected?.monthTitle === month.title && selected?.day === day;
            return (
              <div key={day} className="flex items-center justify-center">
                <button
                  type="button"
                  onClick={() => onSelect({ monthTitle: month.title, day, type: depType })}
                  title={`${day} ${month.title} — ${meta.tagText} (Click to book)`}
                  className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex flex-col items-center justify-center leading-none transition-transform hover:scale-105 cursor-pointer ${meta.circleClass} ${
                    isSelected ? 'ring-2 ring-offset-2 ring-[#1B2A4A] scale-105' : ''
                  }`}
                >
                  <span className="text-xs sm:text-[13px] font-extrabold tabular-nums">{day}</span>
                  <span className={`text-[6.2px] sm:text-[6.5px] font-bold tracking-tight mt-0.5 uppercase ${meta.subClass}`}>
                    {meta.label}
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const LegendBar: React.FC = () => (
  <div className="flex flex-wrap items-center justify-between gap-3 py-2.5 px-4 rounded-xl bg-[#FAF6EF] border border-[#E6E2D3] text-[11px] sm:text-xs text-[#1E293B]">
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-semibold">
      <span className="inline-flex items-center gap-1.5">
        <span className="w-4 h-4 rounded-full bg-[#FFF8EE] border-[1.75px] border-[#E67E22]" />
        <span>Departure</span>
      </span>
      <span className="inline-flex items-center gap-1.5">
        <span className="w-4 h-4 rounded-full bg-[#E67E22]" />
        <span>Popular Date</span>
      </span>
      <span className="inline-flex items-center gap-1.5">
        <span className="w-4 h-4 rounded-full bg-[#0D6E6E]" />
        <span>Long Weekend</span>
      </span>
      <span className="inline-flex items-center gap-1.5">
        <span className="w-4 h-4 rounded-full bg-[#6B3FA0]" />
        <span>Festival</span>
      </span>
    </div>
    <span className="font-bold text-[#1B2A4A]">Max 30 seats per group</span>
  </div>
);

export const AdiKailashCalendar2027: React.FC<AdiKailashCalendar2027Props> = ({ onReserveDate }) => {
  const [season, setSeason] = useState<'may-jun' | 'sep-nov' | 'all'>('all');
  const [selected, setSelected] = useState<SelectedDate | null>(null);

  const handleBook = (label: string) => {
    if (onReserveDate) {
      onReserveDate(label);
    } else {
      window.open(
        `https://wa.me/917248285767?text=${encodeURIComponent(`Hello GoTrek Team, I would like to book a seat for Adi Kailash & Om Parvat Yatra — ${label}.`)}`,
        '_blank'
      );
    }
  };

  return (
    <div className="rounded-[24px] sm:rounded-[28px] overflow-hidden border border-[#E6E2D3] bg-[#FDFBF7] shadow-sm">
      {/* Banner Header matching PDF */}
      <div className="relative bg-gradient-to-br from-[#16263F] via-[#1B2A4A] to-[#0D4F4F] px-5 sm:px-8 py-6 sm:py-7 text-white border-b-4 border-[#E67E22]">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-[#F5C563]">
              <Calendar size={14} />
              <span>Gotrek travels · UTDB Approved</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold tracking-tight text-white">
              Adi Kailash &amp; Om Parvat Yatra
            </h3>
            <p className="text-sm sm:text-base font-bold text-[#F5C563]">
              Group Departures 2027 <span className="text-white/90 font-medium text-xs sm:text-sm">· Ex Delhi / Dehradun / Kathgodam</span>
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span className="px-3.5 py-1 rounded-full bg-[#E67E22] text-white text-[11px] font-bold">
                Every alternate day
              </span>
              <span className="px-3.5 py-1 rounded-full bg-white/12 border border-white/20 text-white text-[11px] font-semibold">
                65 fixed departures · May–Jun (31) &amp; Sep–Nov (34)
              </span>
            </div>
          </div>

          <a
            href="/assets/aistudio/GOTREK_TRAVELS_CALENDAR_2027_2e0d1df0.pdf"
            download="GoTrek-Travels-Adi-Kailash-Calendar-2027.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-white/12 hover:bg-white/20 border border-white/25 text-white text-xs font-bold transition-colors shrink-0 whitespace-nowrap"
          >
            <Download size={14} className="text-[#F5C563]" />
            <span>Download Calendar PDF</span>
          </a>
        </div>
      </div>

      {/* Season Filter Switcher */}
      <div className="px-5 sm:px-8 pt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'all' as const, label: 'All 2027 (65)' },
            { id: 'may-jun' as const, label: 'May – June (31)' },
            { id: 'sep-nov' as const, label: 'Sep – Nov (34)' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSeason(tab.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                season === tab.id
                  ? 'bg-[#1B2A4A] text-white shadow-2xs'
                  : 'bg-[#F5F2ED] text-[#5A5A40] hover:bg-[#E6E2D3]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <span className="text-[11px] text-[#5A5A40]">Tap any circled date to reserve your seat</span>
      </div>

      <div className="p-5 sm:p-8 space-y-6">
        {/* Selected Date Action Strip */}
        {selected && (
          <div className="p-4 rounded-2xl bg-[#1B2A4A] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md">
            <div className="flex items-center gap-3">
              <span className={`w-10 h-10 rounded-full flex items-center justify-center font-extrabold text-sm shrink-0 ${TYPE_META[selected.type].circleClass}`}>
                {selected.day}
              </span>
              <div>
                <div className="text-sm font-bold text-white">
                  {selected.day} {selected.monthTitle}
                </div>
                <div className="text-[11px] text-[#F5C563] font-medium">
                  {TYPE_META[selected.type].tagText} · Ex Delhi / Dehradun / Kathgodam · Max 30 seats
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleBook(`${selected.day} ${selected.monthTitle} (${TYPE_META[selected.type].tagText})`)}
                className="px-4 py-2 rounded-full bg-[#E67E22] hover:bg-[#d36e17] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Sparkles size={13} />
                <span>Reserve This Date</span>
              </button>
              <a
                href={`https://wa.me/917248285767?text=${encodeURIComponent(`Hello GoTrek Team, please share availability for Adi Kailash & Om Parvat Yatra on ${selected.day} ${selected.monthTitle} (${TYPE_META[selected.type].tagText}).`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center gap-1.5"
              >
                <WhatsAppIcon size={14} />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        )}

        {/* MAY – JUNE 2027 */}
        {(season === 'all' || season === 'may-jun') && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E6E2D3] pb-2">
              <h4 className="font-serif text-lg sm:text-xl font-bold text-[#1B2A4A]">
                Season 1 · May – June 2027
              </h4>
              <span className="text-xs font-bold text-[#0D6E6E]">31 fixed departures · Every alternate day</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SEASON_MAY_JUNE.map((month) => (
                <MonthCard key={month.id} month={month} selected={selected} onSelect={setSelected} />
              ))}
            </div>

            <LegendBar />

            <div className="p-5 rounded-2xl bg-white border border-[#E6E2D3] space-y-3 shadow-2xs">
              <h5 className="font-serif font-bold text-base text-[#1B2A4A]">
                Festivals &amp; Long Weekends — May–June 2027
              </h5>
              <div className="divide-y divide-[#F0ECE2]">
                {FESTIVALS_MAY_JUNE.map((row) => (
                  <div key={row.date} className="py-2 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-xs">
                    <div className="sm:w-40 flex items-center gap-2 font-bold text-[#1B2A4A] shrink-0">
                      <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${row.dot}`} />
                      <span>{row.date}</span>
                    </div>
                    <div className="text-[#4B4B3E]">{row.desc}</div>
                  </div>
                ))}
              </div>
              <p className="text-[11px] text-[#64748B] italic pt-1">
                *Subject to moon sighting. Holidays vary by state.
              </p>
            </div>
          </div>
        )}

        {/* SEP – NOV 2027 */}
        {(season === 'all' || season === 'sep-nov') && (
          <div className={`space-y-4 ${season === 'all' ? 'pt-4 border-t border-[#E6E2D3]' : ''}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E6E2D3] pb-2">
              <h4 className="font-serif text-lg sm:text-xl font-bold text-[#1B2A4A]">
                Season 2 · September – November 2027
              </h4>
              <span className="text-xs font-bold text-[#0D6E6E]">34 fixed departures · 10 Sep – 15 Nov</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SEASON_SEP_NOV.slice(0, 2).map((month) => (
                <MonthCard key={month.id} month={month} selected={selected} onSelect={setSelected} />
              ))}
            </div>

            {season === 'sep-nov' && <LegendBar />}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
              <MonthCard month={SEASON_SEP_NOV[2]} selected={selected} onSelect={setSelected} />

              <div className="p-5 rounded-2xl bg-white border border-[#E6E2D3] space-y-3 shadow-2xs flex flex-col justify-between">
                <div className="space-y-3">
                  <div>
                    <h5 className="font-serif font-bold text-base text-[#1B2A4A]">
                      Festivals &amp; Long Weekends
                    </h5>
                    <p className="text-xs font-semibold text-[#E67E22]">September – November 2027</p>
                  </div>
                  <div className="divide-y divide-[#F0ECE2]">
                    {FESTIVALS_SEP_NOV.map((row) => (
                      <div key={row.date} className="py-1.5 flex items-start gap-2.5 text-xs">
                        <span className={`w-2.5 h-2.5 rounded-full shrink-0 mt-1 ${row.dot}`} />
                        <div className="min-w-0">
                          <span className="font-bold text-[#1B2A4A]">{row.date}</span>
                          <span className="text-[#4B4B3E]"> — {row.desc}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="text-[11px] text-[#64748B] italic">
                    Festival dates as per Panchang; may vary by a day.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleBook('Sep–Nov 2027 Group Batch')}
                  className="w-full py-3 rounded-xl bg-[#E67E22] hover:bg-[#d36e17] text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  Only 30 seats per group — Book now!
                  <span className="block text-[10px] font-medium text-amber-50 mt-0.5">
                    Dates subject to weather &amp; permit conditions
                  </span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Orange CTA Strip matching PDF */}
        <div className="rounded-2xl bg-[#E67E22] px-5 py-4 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="font-bold text-sm sm:text-base">Only 30 seats per group — Book your seat now!</div>
            <div className="text-xs text-amber-50">Dates subject to weather &amp; permit conditions</div>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href="tel:+917248285767"
              className="px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 border border-white/30 text-white text-xs font-bold inline-flex items-center gap-1.5"
            >
              <Phone size={13} />
              <span>+91 7248285767</span>
            </a>
            <button
              type="button"
              onClick={() => handleBook('Adi Kailash & Om Parvat Yatra 2027')}
              className="px-4 py-2 rounded-full bg-[#1B2A4A] hover:bg-[#111c33] text-white text-xs font-bold cursor-pointer"
            >
              Reserve Seat
            </button>
          </div>
        </div>
      </div>

      {/* Footer Strip matching PDF */}
      <div className="bg-[#1B2A4A] px-5 sm:px-8 py-3.5 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
        <div>
          <div className="font-bold">+91 7248285767 · 7248235767</div>
          <div className="text-[11px] text-slate-300">www.gotrektravels.com · support@gotrektravels.com</div>
        </div>
        <div className="font-serif font-bold text-lg text-[#F5C563]">Har Har Mahadev</div>
      </div>
    </div>
  );
};
