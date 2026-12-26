/**
 * JEDYNE miejsce z cenami. Korzysta z niego strona (cennik), podstrony usługowe
 * oraz HTML dla Google i AI (seo/prerender.ts). Zmień cenę tutaj, a zmieni się wszędzie.
 */
import type { Lang } from "../components/Translations/FormTranslations";

export type OfferId = "live" | "masterclass" | "omakase" | "wedding";

export interface PriceTier {
  group: Record<Lang, string>;
  /** Brak obu cen oznacza wycenę indywidualną */
  basic?: number;
  premium?: number;
}

interface OfferPricing {
  /** Cena za całe wydarzenie czy za osobę */
  per: "event" | "person";
  tiers: PriceTier[];
}

const people = (range: string) => ({ pl: `${range} os.`, en: `${range} ppl.` });
const upTo = (max: number) => ({ pl: `do ${max} os.`, en: `up to ${max} ppl.` });

/** Wszystkie kwoty w zł brutto. */
export const PRICING: Record<OfferId, OfferPricing> = {
  live: {
    per: "event",
    tiers: [
      { group: people("10–19"), basic: 2500, premium: 3000 },
      { group: people("20–29"), basic: 3000, premium: 3500 },
      { group: people("30+"), basic: 3500, premium: 4000 },
      { group: people("50+"), basic: 4000, premium: 5000 },
    ],
  },
  masterclass: {
    per: "event",
    tiers: [
      { group: upTo(20), basic: 2500, premium: 3000 },
      { group: people("20–30"), basic: 3000, premium: 3500 },
      { group: people("30+") },
    ],
  },
  omakase: {
    per: "person",
    tiers: [
      { group: people("8–14"), premium: 350 },
      { group: people("15–19"), premium: 300 },
    ],
  },
  wedding: {
    per: "event",
    tiers: [
      { group: upTo(40), basic: 3000, premium: 3500 },
      { group: people("40+"), basic: 4000, premium: 5000 },
    ],
  },
};

export const minPrice = (id: OfferId) =>
  Math.min(...PRICING[id].tiers.flatMap((t) => t.basic ?? t.premium ?? []));

export const hasBasic = (id: OfferId) => PRICING[id].tiers.some((t) => t.basic !== undefined);

/** Kwota w tabeli, np. „2500 zł” */
export const formatPrice = (value: number, lang: Lang) => `${value} ${lang === "pl" ? "zł" : "PLN"}`;

/** Zapowiedź ceny, np. „od 2500 zł”, „from 300 PLN per person” */
export const fromPrice = (value: number, per: OfferPricing["per"], lang: Lang) =>
  lang === "pl"
    ? `od ${value} zł${per === "person" ? " / os." : ""}`
    : `from ${value} PLN${per === "person" ? " / person" : ""}`;

export const PRICE_LABELS = {
  pl: {
    guests: "Liczba gości",
    individual: "Wycena indywidualna",
    event: "Ceny brutto za całe wydarzenie.",
    person: "Ceny brutto za osobę.",
  },
  en: {
    guests: "Guests",
    individual: "Individual quote",
    event: "Gross prices per event.",
    person: "Gross prices per person.",
  },
} as const;
