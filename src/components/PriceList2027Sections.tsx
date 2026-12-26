import React, { useState } from "react";
import { ArrowRight, Check, X } from "lucide-react";
import {
  ADI_KAILASH_PRICE_NOTES,
  ADI_KAILASH_PRICE_TABLES,
  CHAR_DHAM_PRICE_META_2027,
  CHAR_DHAM_VEHICLE_RATES_2027,
  DARMA_VALLEY_PRICE_NOTES,
  DARMA_VALLEY_PRICE_TABLES,
  KAILASH_PRICE_2027,
  formatINR,
} from "../data/priceList2027Data";

interface ChartActionProps {
  onSelectRate?: (summary: string) => void;
  onViewTour?: (slug: string) => void;
  compact?: boolean;
}

/* -------------------------------------------------------------------------- */
/*  1. Adi Kailash Yatra 2027 Price Chart                                     */
/* -------------------------------------------------------------------------- */
export const AdiKailashPriceChart2027: React.FC<ChartActionProps> = ({
  onSelectRate,
  onViewTour,
  compact = false,
}) => (
  <div className="space-y-6">
    {!compact && (
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B45309]">
            Official Rate Chart · 2027 Season
          </p>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1B2A4A] mt-1">
            Adi Kailash Yatra 2027
          </h2>
          <p className="text-xs sm:text-sm text-[#5A5A40] mt-1">
            Om Parvat · Adi Kailash · Adi Kailash with Darma Valley · Per person rates
          </p>
        </div>
        {onViewTour && (
          <button
            type="button"
            onClick={() => onViewTour("adi-kailash")}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1B2A4A] hover:text-[#B45309] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Open Adi Kailash Itinerary</span>
            <ArrowRight size={14} />
          </button>
        )}
      </div>
    )}

    <div className="space-y-6">
      {ADI_KAILASH_PRICE_TABLES.map((table) => (
        <div key={table.id} className="space-y-2.5">
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
            <h3 className="text-base sm:text-lg font-serif font-bold text-[#1B2A4A]">
              {table.title}
            </h3>
            <span className="text-xs sm:text-sm font-semibold text-[#B45309]">
              {table.duration}
            </span>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#E6E2D3] bg-white shadow-xs">
            <table className="w-full min-w-[600px] border-collapse text-sm">
              <thead>
                <tr className="bg-[#F5C563] text-[#18181B]">
                  <th className="px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider w-[28%]">
                    Category
                  </th>
                  <th className="px-4 py-3 text-center text-[11px] font-bold uppercase tracking-wider">
                    Ex Delhi / Dehradun
                  </th>
                  <th className="px-4 py-3 text-center text-[11px] font-bold uppercase tracking-wider">
                    Ex Kathgodam
                  </th>
                  <th className="px-4 py-3 text-center text-[11px] font-bold uppercase tracking-wider">
                    Ex Pithoragarh
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6E2D3]">
                {table.rows.map((row) => (
                  <tr key={row.category} className="group">
                    <td className="px-4 py-3.5 bg-[#18181B] text-white font-semibold text-xs sm:text-sm whitespace-nowrap">
                      {row.category}
                    </td>
                    {[
                      { label: "Ex Delhi / Dehradun", value: row.exDelhiDehradun },
                      { label: "Ex Kathgodam", value: row.exKathgodam },
                      { label: "Ex Pithoragarh", value: row.exPithoragarh },
                    ].map((cell) => (
                      <td
                        key={cell.label}
                        className="px-4 py-3.5 text-center font-bold text-[#18181B] tabular-nums bg-white hover:bg-[#FAF6EF] transition-colors"
                      >
                        {onSelectRate ? (
                          <button
                            type="button"
                            onClick={() =>
                              onSelectRate(
                                `${table.title} (${table.duration}) — ${row.category}, ${cell.label} (${formatINR(cell.value)}/person)`
                              )
                            }
                            className="w-full py-1 rounded-lg hover:text-[#B45309] transition-colors cursor-pointer"
                            title={`Inquire for ${row.category} · ${cell.label}`}
                          >
                            {formatINR(cell.value)}
                          </button>
                        ) : (
                          formatINR(cell.value)
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>

    <div className="p-4 sm:p-5 rounded-2xl bg-[#F5F2ED] border border-[#E6E2D3] space-y-1.5">
      <div className="text-xs font-bold text-[#1B2A4A]">Important notes</div>
      <ul className="space-y-1 text-xs text-[#5A5A40]">
        {ADI_KAILASH_PRICE_NOTES.map((note) => (
          <li key={note} className="flex items-start gap-2">
            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#B45309] shrink-0" />
            <span>{note}</span>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

/* -------------------------------------------------------------------------- */
/*  2. Darma Valley 2027 Price Chart                                          */
/* -------------------------------------------------------------------------- */
export const DarmaValleyPriceChart2027: React.FC<ChartActionProps> = ({
  onSelectRate,
  onViewTour,
  compact = false,
}) => (
  <div className="space-y-6">
    {!compact && (
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B45309]">
            Official Rate Chart · 2027 Season
          </p>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1B2A4A] mt-1">
            Darma Valley 2027
          </h2>
          <p className="text-xs sm:text-sm text-[#5A5A40] mt-1">
            Panchachuli Base Camp &amp; Zero Point Trek · Per person rates
          </p>
        </div>
        {onViewTour && (
          <button
            type="button"
            onClick={() => onViewTour("darma-valley")}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1B2A4A] hover:text-[#B45309] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Open Darma Valley Itinerary</span>
            <ArrowRight size={14} />
          </button>
        )}
      </div>
    )}

    <div className="space-y-6">
      {DARMA_VALLEY_PRICE_TABLES.map((table) => (
        <div key={table.id} className="space-y-2.5">
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
            <h3 className="text-base sm:text-lg font-serif font-bold text-[#1B2A4A]">
              {table.title}
            </h3>
            <span className="text-xs sm:text-sm font-semibold text-[#B45309]">
              {table.duration}
            </span>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#E6E2D3] bg-white shadow-xs">
            <table className="w-full min-w-[480px] border-collapse text-sm">
              <thead>
                <tr className="bg-[#F5C563] text-[#18181B]">
                  <th className="px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider w-[34%]">
                    Pickup / Drop
                  </th>
                  <th className="px-4 py-3 text-center text-[11px] font-bold uppercase tracking-wider">
                    Elite
                  </th>
                  <th className="px-4 py-3 text-center text-[11px] font-bold uppercase tracking-wider">
                    Comfort / Standard
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6E2D3]">
                {table.rows.map((row) => (
                  <tr key={row.pickupDrop}>
                    <td className="px-4 py-3.5 bg-[#18181B] text-white font-semibold text-xs sm:text-sm whitespace-nowrap">
                      {row.pickupDrop}
                    </td>
                    {[
                      { label: "Elite", value: row.elite },
                      { label: "Comfort / Standard", value: row.comfortStandard },
                    ].map((cell) => (
                      <td
                        key={cell.label}
                        className="px-4 py-3.5 text-center font-bold text-[#18181B] tabular-nums bg-white hover:bg-[#FAF6EF] transition-colors"
                      >
                        {onSelectRate ? (
                          <button
                            type="button"
                            onClick={() =>
                              onSelectRate(
                                `${table.title} (${table.duration}) — ${cell.label}, Ex ${row.pickupDrop} (${formatINR(cell.value)}/person)`
                              )
                            }
                            className="w-full py-1 rounded-lg hover:text-[#B45309] transition-colors cursor-pointer"
                          >
                            {formatINR(cell.value)}
                          </button>
                        ) : (
                          formatINR(cell.value)
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>

    <div className="p-4 sm:p-5 rounded-2xl bg-[#F5F2ED] border border-[#E6E2D3] space-y-1.5">
      <div className="text-xs font-bold text-[#1B2A4A]">Important notes</div>
      <ul className="space-y-1 text-xs text-[#5A5A40]">
        {DARMA_VALLEY_PRICE_NOTES.map((note) => (
          <li key={note} className="flex items-start gap-2">
            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#B45309] shrink-0" />
            <span>{note}</span>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

/* -------------------------------------------------------------------------- */
/*  3. Kailash Mansarovar Yatra 2027 Price List                               */
/* -------------------------------------------------------------------------- */
export const KailashPriceChart2027: React.FC<ChartActionProps> = ({
  onSelectRate,
  onViewTour,
  compact = false,
}) => (
  <div className="space-y-6">
    {!compact && (
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B45309]">
            Price List · 9 Group Batches · May – September 2027
          </p>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1B2A4A] mt-1">
            Kailash Mansarovar Yatra 2027
          </h2>
          <p className="text-xs sm:text-sm text-[#5A5A40] mt-1">
            15 Days / 14 Nights · Kathmandu to Kathmandu · By road via Nepal
          </p>
        </div>
        {onViewTour && (
          <button
            type="button"
            onClick={() => onViewTour("kailash-mansarovar")}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1B2A4A] hover:text-[#B45309] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Open Kailash Itinerary</span>
            <ArrowRight size={14} />
          </button>
        )}
      </div>
    )}

    {/* Summary Pricing Cards */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
      <div className="rounded-2xl bg-[#18181B] text-white p-6 flex flex-col justify-between gap-2">
        <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#F5C563]">
          Package Price · Per Person
        </div>
        <div className="flex flex-wrap items-baseline gap-2">
          <span className="text-3xl sm:text-4xl font-serif font-bold text-[#F5C563] tabular-nums">
            {formatINR(KAILASH_PRICE_2027.packagePrice)}
          </span>
          <span className="text-sm font-bold text-white">{KAILASH_PRICE_2027.gstNote}</span>
        </div>
        <p className="text-xs text-slate-300">{KAILASH_PRICE_2027.summaryLine}</p>
      </div>

      <div className="rounded-2xl bg-[#FAF6EF] border border-[#F5C563] p-6 flex flex-col justify-between gap-2">
        <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#B45309]">
          Booking Amount
        </div>
        <div className="flex flex-wrap items-baseline gap-2">
          <span className="text-3xl sm:text-4xl font-serif font-bold text-[#18181B] tabular-nums">
            {formatINR(KAILASH_PRICE_2027.bookingAmount)}
          </span>
          <span className="text-sm font-bold text-[#18181B]">{KAILASH_PRICE_2027.gstNote}</span>
        </div>
        <p className="text-xs text-[#5A5A40]">{KAILASH_PRICE_2027.bookingLine}</p>
      </div>
    </div>

    {/* 9 Batches Table */}
    <div className="overflow-x-auto rounded-2xl border border-[#E6E2D3] bg-white shadow-xs">
      <table className="w-full min-w-[560px] border-collapse text-sm">
        <thead>
          <tr className="bg-[#F5C563] text-[#18181B]">
            <th className="px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider w-[22%]">
              Batch
            </th>
            <th className="px-4 py-3 text-center text-[11px] font-bold uppercase tracking-wider">
              Arrive Kathmandu
            </th>
            <th className="px-4 py-3 text-center text-[11px] font-bold uppercase tracking-wider">
              Depart Kathmandu
            </th>
            <th className="px-4 py-3 text-right text-[11px] font-bold uppercase tracking-wider">
              Price Per Person
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E6E2D3]">
          {KAILASH_PRICE_2027.batches.map((b) => (
            <tr key={b.batch} className="hover:bg-[#FAF6EF] transition-colors">
              <td className="px-4 py-3 bg-[#18181B] text-white font-semibold text-xs sm:text-sm whitespace-nowrap">
                {b.batch}
              </td>
              <td className="px-4 py-3 text-center text-[#1B2A4A] text-xs sm:text-sm whitespace-nowrap">
                {b.arrive}
              </td>
              <td className="px-4 py-3 text-center text-[#1B2A4A] text-xs sm:text-sm whitespace-nowrap">
                {b.depart}
              </td>
              <td className="px-4 py-3 text-right font-bold text-[#18181B] tabular-nums whitespace-nowrap">
                {onSelectRate ? (
                  <button
                    type="button"
                    onClick={() =>
                      onSelectRate(
                        `Kailash Mansarovar Yatra 2027 — ${b.batch} (${b.arrive} to ${b.depart}, ${formatINR(b.price)} + 5% GST)`
                      )
                    }
                    className="hover:text-[#B45309] transition-colors cursor-pointer"
                  >
                    {formatINR(b.price)}
                  </button>
                ) : (
                  formatINR(b.price)
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <p className="text-xs text-[#5A5A40]">{KAILASH_PRICE_2027.taxNote}</p>

    {/* Included / Not Included */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-1">
      <div className="space-y-2.5">
        <h3 className="text-sm font-serif font-bold text-[#1B2A4A]">Included</h3>
        <ul className="space-y-1.5 text-xs text-[#5A5A40]">
          {KAILASH_PRICE_2027.included.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <Check size={14} className="text-emerald-700 shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="space-y-2.5">
        <h3 className="text-sm font-serif font-bold text-[#1B2A4A]">Not Included</h3>
        <ul className="space-y-1.5 text-xs text-[#5A5A40]">
          {KAILASH_PRICE_2027.notIncluded.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <X size={14} className="text-rose-700 shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>

    <div className="p-4 rounded-2xl bg-[#F5F2ED] border border-[#E6E2D3] text-xs text-[#5A5A40]">
      <strong className="text-[#1B2A4A]">Please note:</strong> {KAILASH_PRICE_2027.pleaseNote}
    </div>
  </div>
);

/* -------------------------------------------------------------------------- */
/*  4. Char Dham Yatra 2027 Vehicle-wise Rate List                            */
/* -------------------------------------------------------------------------- */
export const CharDhamRateTable2027: React.FC<ChartActionProps> = ({
  onSelectRate,
  onViewTour,
  compact = false,
}) => {
  const [selectedVehicle, setSelectedVehicle] = useState<string>("all");

  const visibleGroups =
    selectedVehicle === "all"
      ? CHAR_DHAM_VEHICLE_RATES_2027
      : CHAR_DHAM_VEHICLE_RATES_2027.filter((g) => g.id === selectedVehicle);

  return (
    <div className="space-y-5">
      {!compact && (
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B45309]">
              Official Rate List · Starting from May 2027
            </p>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1B2A4A] mt-1">
              Char Dham Yatra 2027
            </h2>
            <p className="text-xs sm:text-sm text-[#5A5A40] mt-1">
              10 Days / 9 Nights · Haridwar to Haridwar · By road + trek
            </p>
          </div>
          {onViewTour && (
            <button
              type="button"
              onClick={() => onViewTour("chardham-yatra")}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1B2A4A] hover:text-[#B45309] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Open Char Dham Itinerary</span>
              <ArrowRight size={14} />
            </button>
          )}
        </div>
      )}

      {/* Vehicle Filter */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
        <button
          type="button"
          onClick={() => setSelectedVehicle("all")}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            selectedVehicle === "all"
              ? "bg-[#1B2A4A] text-white"
              : "bg-stone-100 text-[#5A5A40] hover:bg-stone-200"
          }`}
        >
          All Vehicles
        </button>
        {CHAR_DHAM_VEHICLE_RATES_2027.map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => setSelectedVehicle(g.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedVehicle === g.id
                ? "bg-[#1B2A4A] text-white"
                : "bg-stone-100 text-[#5A5A40] hover:bg-stone-200"
            }`}
          >
            {g.vehicle === "Tempo Traveller" ? `TT ${g.subtitle}` : g.vehicle}
          </button>
        ))}
      </div>

      {/* Rate Matrix */}
      <div className="overflow-x-auto rounded-2xl border border-[#E6E2D3] bg-white shadow-xs">
        <table className="w-full min-w-[600px] border-collapse text-sm">
          <thead>
            <tr className="bg-[#F5C563] text-[#18181B]">
              <th className="px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider w-[28%]">
                Vehicle
              </th>
              <th className="px-4 py-3 text-center text-[11px] font-bold uppercase tracking-wider w-[10%]">
                Pax
              </th>
              <th className="px-4 py-3 text-center text-[11px] font-bold uppercase tracking-wider">
                Comfort
              </th>
              <th className="px-4 py-3 text-center text-[11px] font-bold uppercase tracking-wider">
                Elite
              </th>
              <th className="px-4 py-3 text-center text-[11px] font-bold uppercase tracking-wider">
                Luxury
              </th>
            </tr>
          </thead>
          <tbody>
            {visibleGroups.map((group) =>
              group.rows.map((row, rowIdx) => (
                <tr
                  key={`${group.id}-${row.pax}`}
                  className={
                    rowIdx === 0
                      ? "border-t-2 border-[#F5C563]/70"
                      : "border-t border-[#E6E2D3]"
                  }
                >
                  {rowIdx === 0 && (
                    <td
                      rowSpan={group.rows.length}
                      className="px-4 py-3.5 bg-[#18181B] text-white align-middle border-b border-white/10"
                    >
                      <div className="font-bold text-sm">{group.vehicle}</div>
                      <div className="text-[11px] text-slate-300 mt-0.5">{group.subtitle}</div>
                    </td>
                  )}
                  <td className="px-4 py-3 text-center font-bold text-[#1B2A4A] tabular-nums bg-[#FAF6EF]">
                    {row.pax}
                  </td>
                  {[
                    { label: "Comfort", value: row.comfort },
                    { label: "Elite", value: row.elite },
                    { label: "Luxury", value: row.luxury },
                  ].map((cell) => (
                    <td
                      key={cell.label}
                      className="px-4 py-3 text-center font-bold text-[#18181B] tabular-nums bg-white hover:bg-[#FAF6EF] transition-colors"
                    >
                      {onSelectRate ? (
                        <button
                          type="button"
                          onClick={() =>
                            onSelectRate(
                              `Char Dham Yatra 2027 — ${group.vehicle} (${group.subtitle}, ${row.pax} pax), ${cell.label} (${formatINR(cell.value)} + 5% GST / person)`
                            )
                          }
                          className="w-full py-0.5 rounded hover:text-[#B45309] transition-colors cursor-pointer"
                        >
                          {formatINR(cell.value)}
                        </button>
                      ) : (
                        formatINR(cell.value)
                      )}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-[#5A5A40]">{CHAR_DHAM_PRICE_META_2027.gstNote}</p>

      {/* Included / Not Included */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-1">
        <div className="space-y-2.5">
          <h3 className="text-sm font-serif font-bold text-[#1B2A4A]">Included</h3>
          <ul className="space-y-1.5 text-xs text-[#5A5A40]">
            {CHAR_DHAM_PRICE_META_2027.included.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <Check size={14} className="text-emerald-700 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-2.5">
          <h3 className="text-sm font-serif font-bold text-[#1B2A4A]">Not Included</h3>
          <ul className="space-y-1.5 text-xs text-[#5A5A40]">
            {CHAR_DHAM_PRICE_META_2027.notIncluded.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <X size={14} className="text-rose-700 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="p-4 rounded-2xl bg-[#F5F2ED] border border-[#E6E2D3] text-xs text-[#5A5A40] leading-relaxed">
        <strong className="text-[#1B2A4A]">Please note:</strong>{" "}
        {CHAR_DHAM_PRICE_META_2027.pleaseNote}{" "}
        <strong className="text-[#1B2A4A]">
          Booking amount: {formatINR(CHAR_DHAM_PRICE_META_2027.bookingAmount)} per person.
        </strong>
      </div>
    </div>
  );
};
