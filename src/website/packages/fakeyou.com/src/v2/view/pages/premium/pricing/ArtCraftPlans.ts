import { ArtCraftPlanSlug } from "@storyteller/components/src/api/premium/ArtCraftBilling";

// Every plan is shown at this single discount off a higher "before" price, on
// BOTH the monthly and yearly tabs. The charged prices are unchanged — this
// only drives the "% OFF" pills, the crossed-out anchor, and the banner copy.
export const PROMO_PCT = 20;

export const CONTACT_EMAIL = "hello@storyteller.ai";

export type ArtCraftColorScheme = "green" | "purple" | "orange";
export type ArtCraftHighlight = "popular" | "best";

export interface ArtCraftPlan {
  slug: ArtCraftPlanSlug;
  name: string;
  monthlyPrice: number;
  yearlyPrice: number;
  originalMonthlyPrice: number;
  features: string[];
  colorScheme: ArtCraftColorScheme;
  highlight?: ArtCraftHighlight;
}

// FakeYou is an audio-first audience, so ArtCraft's audio models lead every list.
const AUDIO_FEATURES = ["Suno music generation", "SeedAudio voice generation"];

export const ARTCRAFT_PLANS: ArtCraftPlan[] = [
  {
    slug: "artcraft_basic",
    name: "Basic",
    monthlyPrice: 8,
    yearlyPrice: 96,
    originalMonthlyPrice: 10,
    colorScheme: "green",
    features: [
      ...AUDIO_FEATURES,
      "1,000 credits / month",
      "~250 Nano Banana images",
      "~67 Nano Banana Pro images",
      "~33 Nano Banana Pro 4K images",
      "~200 GPT-Image-1.5 images",
      "~63 seconds Seedance 2.0 video",
      "~45 seconds Kling 3.0 Pro video",
      "You Own ArtCraft Forever",
    ],
  },
  {
    slug: "artcraft_pro",
    name: "Pro",
    monthlyPrice: 28,
    yearlyPrice: 336,
    originalMonthlyPrice: 35,
    colorScheme: "purple",
    highlight: "popular",
    features: [
      ...AUDIO_FEATURES,
      "3,750 credits / month",
      "~938 Nano Banana images",
      "~250 Nano Banana Pro images",
      "~125 Nano Banana Pro 4K images",
      "~750 GPT-Image-1.5 images",
      "~234 seconds Seedance 2.0 video",
      "~167 seconds Kling 3.0 Pro video",
      "You Own ArtCraft Forever",
    ],
  },
  {
    slug: "artcraft_max",
    name: "Max",
    monthlyPrice: 48,
    yearlyPrice: 576,
    originalMonthlyPrice: 60,
    colorScheme: "orange",
    highlight: "best",
    features: [
      ...AUDIO_FEATURES,
      "6,600 credits / month",
      "~1,650 Nano Banana images",
      "~440 Nano Banana Pro images",
      "~220 Nano Banana Pro 4K images",
      "~1,320 GPT-Image-1.5 images",
      "~413 seconds Seedance 2.0 video",
      "~295 seconds Kling 3.0 Pro video",
      "You Own ArtCraft Forever",
    ],
  },
];

export const ENTERPRISE_FEATURES = [
  ...AUDIO_FEATURES,
  "Bespoke credit allocation",
  "Secure models",
  "Support SLAs",
  "Custom integrations",
];

export interface PlanPricing {
  /** Displayed price (per month) for the active cadence — a whole dollar amount. */
  current: number;
  /** Crossed-out "before" price the discount is applied to — a whole dollar amount. */
  basePrice: number;
  /** Discount of `current` vs `basePrice` — always PROMO_PCT. */
  discountPct: number;
}

/** Pricing for a plan in the given cadence. The current price is unchanged; the
 *  base/anchor is current ÷ (1 − PROMO_PCT), rounded to a whole dollar so prices
 *  never show cents. */
export function planPricing(plan: ArtCraftPlan, isYearly: boolean): PlanPricing {
  const current = isYearly
    ? Math.round(plan.yearlyPrice / 12)
    : plan.originalMonthlyPrice;
  const basePrice = Math.round(current / (1 - PROMO_PCT / 100));
  return { current, basePrice, discountPct: PROMO_PCT };
}
