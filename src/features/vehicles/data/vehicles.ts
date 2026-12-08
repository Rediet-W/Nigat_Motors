import type { Locale } from "@/i18n/config";

/**
 * VEHICLE LISTING — one entry per model offered.
 *
 * Public facts are filled in (make, model, body type, powertrain) plus key
 * `specs` from manufacturer data. Empty values are simply hidden on the site:
 *   - `year`, `specs`         → spec rows appear once filled
 *   - `price`                 → "from ETB …" / "ETB …"; otherwise "Price on request"
 *   - `availability`          → "Available now" / "On order · 6–8 weeks"
 *
 * SPECS — manufacturer figures for the China-market model (BYD China /
 * Fangchengbao) or, for Toyota, Toyota's global media release. Where a model
 * has two battery sizes both are listed ("small / large"). Range is CLTC (the
 * Chinese test cycle, which reads higher than real-world driving).
 * CONFIRM with Nigat which trim(s) and model year are imported, then trim
 * the figures to match:
 *   - Seagull: figures are the 3,780 mm Seagull; BYD launched a larger
 *     second-generation Seagull in China in September 2026.
 *   - Sea Lion 06 EV: 2025 launch figures; later versions have larger batteries.
 *   - Leopard: figures are the Leopard 5 (31.8 kWh battery trim).
 *
 * AVAILABILITY — SAMPLE values only, to show the layout. CONFIRM real stock
 * and lead times with Nigat's sales team before launch.
 *
 * PHOTOS — official manufacturer press/media images only, never stock photos
 * of other cars. Files live in `public/images/vehicles/<slug>/`; the first is
 * the card photo: a studio front three-quarter view, framed the same way for
 * every model. The rest follow the order side, rear, interior, dashboard.
 * Product shots only: no lifestyle photos with people in them.
 * Sources:
 *   - Seagull      BYD Denmark press kit (mynewsdesk.com/dk/byd-danmark),
 *                  sold in Europe as the DOLPHIN SURF
 *   - Yuan Up      BYD Denmark press kit, sold in Europe as the ATTO 2
 *   - Sea Lion 06  BYD China (bydauto.com.cn), 2026 Sea Lion 06 EV
 *   - Leopard      Fangchengbao, BYD's Leopard brand (fangchengbao.com), Leopard 5
 *   - Corolla Cross Toyota UK media site (media.toyota.co.uk), global-spec model
 *   - E7           no official image source online; shows a branded name tile
 *
 * CONFIRM (body type / powertrain): BYD E7, BYD Leopard (photos are the
 * Leopard 5, so confirm the model) and BYD Sea Lion 06 (EV or DM-i plug-in
 * hybrid version? Photos are the EV).
 */

export type BodyType = "sedan" | "suv" | "pickup" | "hatchback";
export type Powertrain = "electric" | "hybrid" | "petrol";

export const BODY_TYPES: BodyType[] = ["sedan", "suv", "pickup", "hatchback"];
export const POWERTRAINS: Powertrain[] = ["electric", "hybrid", "petrol"];

export interface VehiclePrice {
  /** `from`: starting price across trims; `exact`: single price. Amount in ETB. */
  kind: "from" | "exact";
  amount: number;
}

export interface VehicleAvailability {
  status: "in-stock" | "on-order";
  /** Lead time for vehicles on order, per locale (e.g. "4–6 weeks"). */
  leadTime?: Record<Locale, string>;
}

export interface VehicleSpecs {
  /** Hybrid / engine description per locale, e.g. "1.5T plug-in hybrid, 4WD". */
  engine?: Record<Locale, string>;
  /** Electric range, e.g. "405 km (CLTC)". */
  range?: string;
  /** Battery capacity / type, e.g. "30.08 / 38.88 kWh". */
  battery?: string;
  /** Peak power, e.g. "55 kW". */
  power?: string;
  /** Length × width × height, e.g. "3,780 × 1,715 × 1,540 mm". */
  dimensions?: string;
  /** Fuel economy, e.g. "4.4 L/100 km". */
  fuelEconomy?: string;
  seats?: number;
  /** Per locale, e.g. { en: "Automatic", am: "አውቶማቲክ" }. */
  transmission?: Record<Locale, string>;
}

export interface VehicleModel {
  slug: string;
  make: string;
  model: string;
  year?: number;
  body: BodyType;
  powertrain: Powertrain;
  /** Show in the home page's featured vehicles. */
  featured?: boolean;
  /** One-line summary per locale. */
  summary: Record<Locale, string>;
  specs: VehicleSpecs;
  price?: VehiclePrice;
  availability?: VehicleAvailability;
  /** 4–6 real photos; the first is the card image. */
  images: { src: string; alt: Record<Locale, string> }[];
}

type VehiclePhoto = VehicleModel["images"][number];

/** Views, with alt-text labels per locale. */
const VIEWS = {
  front: { en: "front three-quarter view", am: "የፊት እና የጎን ገጽታ" },
  frontOn: { en: "front view", am: "የፊት ገጽታ" },
  side: { en: "side view", am: "የጎን ገጽታ" },
  rear: { en: "rear view", am: "የኋላ ገጽታ" },
  rearThreeQuarter: { en: "rear three-quarter view", am: "የኋላ እና የጎን ገጽታ" },
  interior: { en: "interior", am: "የውስጥ ክፍል" },
  rearSeats: { en: "rear seats", am: "የኋላ መቀመጫዎች" },
  frontSeats: { en: "front seats", am: "የፊት መቀመጫዎች" },
  boot: { en: "boot", am: "የዕቃ መጫኛ" },
  dashboard: { en: "dashboard", am: "ዳሽቦርድ" },
} satisfies Record<string, Record<Locale, string>>;

/** Builds a model's photo list from `public/images/vehicles/<slug>/<file>.jpg`. */
function photos(slug: string, name: string, shots: [file: string, view: keyof typeof VIEWS][]): VehiclePhoto[] {
  return shots.map(([file, view]) => ({
    src: `/images/vehicles/${slug}/${file}.jpg`,
    alt: { en: `${name}, ${VIEWS[view].en}`, am: `${name}፣ ${VIEWS[view].am}` },
  }));
}

export const VEHICLES: VehicleModel[] = [
  {
    slug: "byd-seagull",
    make: "BYD",
    model: "Seagull",
    body: "hatchback",
    powertrain: "electric",
    featured: true,
    summary: {
      en: "A compact electric hatchback for easy, low-cost city driving.",
      am: "ለቀላል እና ቆጣቢ የከተማ ማሽከርከር አነስተኛ የኤሌክትሪክ ሃችባክ።",
    },
    specs: {
      range: "305 / 405 km (CLTC)",
      battery: "30.08 / 38.88 kWh",
      power: "55 kW",
      seats: 4,
      dimensions: "3,780 × 1,715 × 1,540 mm",
    },
    availability: { status: "in-stock" },
    images: photos("byd-seagull", "BYD Seagull", [
      ["01-front", "front"],
      ["02-side", "side"],
      ["03-rear", "rearThreeQuarter"],
      ["04-interior", "interior"],
      ["05-dashboard", "dashboard"],
      ["06-front-street", "front"],
    ]),
  },
  {
    slug: "byd-yuan-up",
    make: "BYD",
    model: "Yuan Up",
    body: "suv",
    powertrain: "electric",
    featured: true,
    summary: {
      en: "A compact electric SUV with a raised driving position and room for the family.",
      am: "ከፍ ያለ የማሽከርከሪያ ቦታ እና ለቤተሰብ በቂ ቦታ ያለው አነስተኛ የኤሌክትሪክ SUV።",
    },
    specs: {
      range: "301 / 401 km (CLTC)",
      battery: "32 / 45.12 kWh",
      power: "70 kW",
      seats: 5,
      dimensions: "4,310 × 1,830 × 1,675 mm",
    },
    availability: { status: "in-stock" },
    images: photos("byd-yuan-up", "BYD Yuan Up", [
      ["01-front", "front"],
      ["02-side", "side"],
      ["03-rear", "rear"],
      ["04-interior", "rearSeats"],
      ["05-dashboard", "dashboard"],
    ]),
  },
  {
    slug: "byd-e7",
    make: "BYD",
    model: "E7",
    body: "sedan",
    powertrain: "electric",
    featured: true,
    summary: {
      en: "An electric sedan for comfortable daily commuting.",
      am: "ለምቹ የዕለት ጉዞ የኤሌክትሪክ ሴዳን።",
    },
    specs: {
      range: "450 / 520 km (CLTC)",
      battery: "48 / 57.6 kWh",
      power: "100 kW",
      seats: 5,
      dimensions: "4,780 × 1,900 × 1,515 mm",
    },
    availability: { status: "on-order", leadTime: { en: "6–8 weeks", am: "ከ6–8 ሳምንት" } },
    images: [],
  },
  {
    slug: "byd-sea-lion-06",
    make: "BYD",
    model: "Sea Lion 06",
    body: "suv",
    powertrain: "electric",
    featured: true,
    summary: {
      en: "A mid-size SUV with space for longer journeys.",
      am: "ለረጅም ጉዞ ሰፊ ቦታ ያለው መካከለኛ መጠን SUV።",
    },
    specs: {
      range: "520 / 605 km (CLTC)",
      battery: "65.28 / 78.72 kWh",
      seats: 5,
      dimensions: "4,810 × 1,920 × 1,675 mm",
    },
    availability: { status: "on-order", leadTime: { en: "6–8 weeks", am: "ከ6–8 ሳምንት" } },
    images: photos("byd-sea-lion-06", "BYD Sea Lion 06", [
      ["01-front", "front"],
      ["02-front-street", "front"],
      ["03-rear", "rearThreeQuarter"],
      ["04-front-seats", "frontSeats"],
      ["05-dashboard", "dashboard"],
      ["06-boot", "boot"],
    ]),
  },
  {
    slug: "byd-leopard",
    make: "BYD",
    model: "Leopard",
    body: "suv",
    powertrain: "hybrid",
    featured: true,
    summary: {
      en: "A rugged SUV built for mixed roads and rough terrain.",
      am: "ለተለያዩ መንገዶች እና ለአስቸጋሪ መሬት የተሠራ ጠንካራ SUV።",
    },
    specs: {
      engine: { en: "1.5T plug-in hybrid, 4WD", am: "1.5T ተሰኪ ሃይብሪድ፣ 4WD" },
      range: "125 km electric · 1,200 km combined (CLTC)",
      battery: "31.8 kWh",
      seats: 5,
      dimensions: "4,890 × 1,970 × 1,920 mm",
    },
    availability: { status: "on-order", leadTime: { en: "8–10 weeks", am: "ከ8–10 ሳምንት" } },
    images: photos("byd-leopard", "BYD Leopard", [
      ["01-front", "front"],
      ["02-side", "side"],
      ["03-rear", "rear"],
      ["04-interior", "interior"],
      ["05-dashboard", "dashboard"],
      ["06-front", "frontOn"],
    ]),
  },
  {
    slug: "toyota-corolla-cross-hybrid",
    make: "Toyota",
    model: "Corolla Cross Hybrid",
    body: "suv",
    powertrain: "hybrid",
    featured: true,
    summary: {
      en: "Toyota's hybrid crossover: low fuel use with proven reliability.",
      am: "የቶዮታ ሃይብሪድ ክሮስኦቨር፦ ዝቅተኛ የነዳጅ ፍጆታ ከተረጋገጠ አስተማማኝነት ጋር።",
    },
    specs: {
      engine: { en: "2.0 L self-charging hybrid", am: "2.0 ሊትር ራሱን የሚሞላ ሃይብሪድ" },
      power: "146 kW (195 bhp)",
      battery: "Lithium-ion hybrid battery",
      seats: 5,
      dimensions: "4,460 × 1,825 × 1,620 mm",
    },
    availability: { status: "in-stock" },
    images: photos("toyota-corolla-cross-hybrid", "Toyota Corolla Cross Hybrid", [
      ["01-front", "front"],
      ["02-side", "side"],
      ["03-rear", "rearThreeQuarter"],
      ["04-interior", "interior"],
      ["05-dashboard", "dashboard"],
    ]),
  },
];

export function getVehicles(): VehicleModel[] {
  return VEHICLES;
}

export function getFeaturedVehicles(limit = 6): VehicleModel[] {
  return VEHICLES.filter((vehicle) => vehicle.featured).slice(0, limit);
}

export function getVehicleBySlug(slug: string): VehicleModel | undefined {
  return VEHICLES.find((vehicle) => vehicle.slug === slug);
}

export function vehicleName(vehicle: VehicleModel): string {
  return [vehicle.make, vehicle.model, vehicle.year].filter(Boolean).join(" ");
}
