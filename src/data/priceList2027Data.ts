export const PRICE_LIST_2027_PDF_URL = "/assets/aistudio/Gotrek-Price-List-2027_1057a5b1.pdf";

export interface AdiKailashPriceTable {
  id: string;
  title: string;
  duration: string;
  rows: {
    category: string;
    exDelhiDehradun: number;
    exKathgodam: number;
    exPithoragarh: number;
  }[];
}

export const ADI_KAILASH_PRICE_TABLES: AdiKailashPriceTable[] = [
  {
    id: "adi-kailash-6d",
    title: "Adi Kailash Yatra",
    duration: "6 Days / 5 Nights",
    rows: [
      { category: "Elite", exDelhiDehradun: 30000, exKathgodam: 28000, exPithoragarh: 24000 },
      { category: "Comfort / Standard", exDelhiDehradun: 27000, exKathgodam: 25000, exPithoragarh: 21000 },
    ],
  },
  {
    id: "adi-kailash-5d",
    title: "Adi Kailash Yatra",
    duration: "5 Days / 4 Nights",
    rows: [
      { category: "Elite", exDelhiDehradun: 28000, exKathgodam: 26000, exPithoragarh: 22000 },
      { category: "Comfort / Standard", exDelhiDehradun: 25000, exKathgodam: 23000, exPithoragarh: 19000 },
    ],
  },
  {
    id: "adi-kailash-darma-6d",
    title: "Adi Kailash with Darma Valley",
    duration: "6 Days / 5 Nights",
    rows: [
      { category: "Elite", exDelhiDehradun: 35000, exKathgodam: 33000, exPithoragarh: 29000 },
      { category: "Comfort / Standard", exDelhiDehradun: 30000, exKathgodam: 28000, exPithoragarh: 24000 },
    ],
  },
];

export const ADI_KAILASH_PRICE_NOTES = [
  "All rates are per person and same for double, triple and quad sharing.",
  "Booking: 20% non-refundable deposit; balance 80% at least 7 days before departure.",
];

export interface DarmaValleyPriceTable {
  id: string;
  title: string;
  duration: string;
  rows: {
    pickupDrop: string;
    elite: number;
    comfortStandard: number;
  }[];
}

export const DARMA_VALLEY_PRICE_TABLES: DarmaValleyPriceTable[] = [
  {
    id: "darma-5d",
    title: "Darma Valley",
    duration: "5 Days / 4 Nights",
    rows: [
      { pickupDrop: "Delhi", elite: 24000, comfortStandard: 22000 },
      { pickupDrop: "Dehradun", elite: 24000, comfortStandard: 22000 },
      { pickupDrop: "Kathgodam", elite: 22000, comfortStandard: 20000 },
    ],
  },
  {
    id: "darma-4d",
    title: "Darma Valley",
    duration: "4 Days / 3 Nights",
    rows: [
      { pickupDrop: "Delhi", elite: 22500, comfortStandard: 20500 },
      { pickupDrop: "Dehradun", elite: 22500, comfortStandard: 20500 },
      { pickupDrop: "Kathgodam", elite: 20500, comfortStandard: 18500 },
    ],
  },
];

export const DARMA_VALLEY_PRICE_NOTES = [
  "All rates are per person and same for double, triple and quad sharing.",
  "Includes stay, breakfast & dinner (pure veg), transport, trek guide and team support.",
  "Booking: 20% non-refundable deposit; balance 80% at least 7 days before departure.",
];

export interface KailashBatch2027 {
  batch: string;
  arrive: string;
  depart: string;
  price: number;
}

export const KAILASH_PRICE_2027 = {
  packagePrice: 255000,
  gstNote: "+ 5% GST",
  bookingAmount: 25000,
  summaryLine: "Same price for every 2027 batch · twin / triple sharing",
  bookingLine: "Per person, to confirm your seat. Balance one month before departure.",
  taxNote: "Rates are per person + 5% GST. TCS as applicable (can be claimed in your ITR).",
  pleaseNote:
    "Valid passport (6 months) and medical certificate are required. Dates are subject to permit and border status. Seats are limited in every batch.",
  batches: [
    { batch: "Batch 01", arrive: "Wed, 26 May", depart: "Wed, 09 Jun", price: 255000 },
    { batch: "Batch 02", arrive: "Sun, 06 Jun", depart: "Sun, 20 Jun", price: 255000 },
    { batch: "Batch 03", arrive: "Sat, 19 Jun", depart: "Sat, 03 Jul", price: 255000 },
    { batch: "Batch 04", arrive: "Fri, 25 Jun", depart: "Fri, 09 Jul", price: 255000 },
    { batch: "Batch 05", arrive: "Tue, 27 Jul", depart: "Tue, 10 Aug", price: 255000 },
    { batch: "Batch 06", arrive: "Thu, 19 Aug", depart: "Thu, 02 Sep", price: 255000 },
    { batch: "Batch 07", arrive: "Tue, 24 Aug", depart: "Tue, 07 Sep", price: 255000 },
    { batch: "Batch 08", arrive: "Fri, 03 Sep", depart: "Fri, 17 Sep", price: 255000 },
    { batch: "Batch 09", arrive: "Tue, 14 Sep", depart: "Tue, 28 Sep", price: 255000 },
  ] as KailashBatch2027[],
  included: [
    "14 nights' stay in Kathmandu, Dhulikhel and Tibet",
    "All pure veg meals: breakfast, lunch, dinner",
    "Tibet visa, permits and entrance fees",
    "All transfers in Nepal and Tibet as per itinerary",
    "Tour escort, Sherpa team, oxygen and oximeter",
    "Yatra kit, devotional kit and yak for luggage",
  ],
  notIncluded: [
    "Air / train fare to and from Kathmandu",
    "Pony / porter during the Kailash Parikrama",
    "Single room supplement",
    "Travel insurance and medical expenses",
    "Extra stay at Darchen, Ashtapad visit",
    "Personal expenses and tips",
  ],
};

export interface CharDhamVehicleRateGroup {
  id: string;
  vehicle: string;
  subtitle: string;
  rows: {
    pax: number;
    comfort: number;
    elite: number;
    luxury: number;
  }[];
}

export const CHAR_DHAM_VEHICLE_RATES_2027: CharDhamVehicleRateGroup[] = [
  {
    id: "swift-dzire",
    vehicle: "Swift Dzire",
    subtitle: "Sedan, up to 4 pax",
    rows: [
      { pax: 2, comfort: 36999, elite: 41499, luxury: 48999 },
      { pax: 3, comfort: 28499, elite: 32999, luxury: 40999 },
      { pax: 4, comfort: 24499, elite: 28999, luxury: 36999 },
    ],
  },
  {
    id: "ertiga",
    vehicle: "Ertiga",
    subtitle: "SUV, up to 6 pax",
    rows: [
      { pax: 4, comfort: 28999, elite: 33499, luxury: 41499 },
      { pax: 5, comfort: 25499, elite: 29999, luxury: 37999 },
      { pax: 6, comfort: 23499, elite: 27999, luxury: 35499 },
    ],
  },
  {
    id: "innova-crysta",
    vehicle: "Innova / Crysta",
    subtitle: "Premium SUV, up to 6 pax",
    rows: [
      { pax: 2, comfort: 51999, elite: 56999, luxury: 64499 },
      { pax: 3, comfort: 38999, elite: 42999, luxury: 50999 },
      { pax: 4, comfort: 31999, elite: 36499, luxury: 44499 },
      { pax: 5, comfort: 27999, elite: 32499, luxury: 39999 },
      { pax: 6, comfort: 24999, elite: 29499, luxury: 37499 },
    ],
  },
  {
    id: "tempo-12",
    vehicle: "Tempo Traveller",
    subtitle: "12 seater",
    rows: [
      { pax: 8, comfort: 26499, elite: 30999, luxury: 38999 },
      { pax: 10, comfort: 23499, elite: 27999, luxury: 35999 },
      { pax: 12, comfort: 21999, elite: 25999, luxury: 34999 },
    ],
  },
  {
    id: "tempo-17",
    vehicle: "Tempo Traveller",
    subtitle: "17 seater",
    rows: [{ pax: 16, comfort: 20999, elite: 24999, luxury: 33499 }],
  },
  {
    id: "tempo-26",
    vehicle: "Tempo Traveller",
    subtitle: "26 seater",
    rows: [{ pax: 22, comfort: 19999, elite: 23999, luxury: 32499 }],
  },
];

export const CHAR_DHAM_PRICE_META_2027 = {
  gstNote: "Rates are per person + 5% GST. The rate depends on the number of travellers sharing one vehicle.",
  bookingAmount: 3000,
  included: [
    "9 nights' stay on twin / triple sharing",
    "9 breakfasts and 9 dinners, pure vegetarian",
    "Transport Haridwar to Haridwar as per itinerary",
    "Char Dham registration assistance",
    "Tour captain on Tempo Traveller tours",
  ],
  notIncluded: [
    "Day 0 stay and meals in Haridwar",
    "Lunch, snacks and personal expenses",
    "Pony, palki, doli and porter charges",
    "Rafting, Tungnath trek and VIP darshan costs",
    "Travel insurance and medical expenses",
  ],
  pleaseNote:
    "Group departures need a minimum of 12 pax. Hotel choice at Kedarnath is limited, so all categories get the best available stay there. Rates can change with travel dates and hotel availability until the booking is confirmed.",
};

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}
