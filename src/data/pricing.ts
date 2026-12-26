/**
 * JEDYNE miejsce z cenami. Korzysta z niego strona (cennik), podstrony usługowe
 * oraz HTML dla Google i AI (seo/prerender.ts). Zmień cenę tutaj, a zmieni się wszędzie.
 */
export type OfferId = "live" | "masterclass" | "omakase" | "wedding";
export type PeopleTab = "8-14" | "15-19" | "20-29" | "30+" | "50+";

export interface PriceTier {
  basic?: number;
  premium: number;
}

export type Pricing = Partial<Record<PeopleTab, PriceTier>>;

export const PEOPLE_TABS: PeopleTab[] = ["8-14", "15-19", "20-29", "30+", "50+"];

/** Ceny w zł za osobę; wesela w zł za całe wydarzenie. */
export const PRICING: Record<OfferId, Pricing> = {
  live: {
    "8-14": { basic: 140, premium: 160 },
    "15-19": { basic: 110, premium: 130 },
    "20-29": { basic: 100, premium: 120 },
    "30+": { basic: 90, premium: 100 },
    "50+": { basic: 80, premium: 90 },
  },
  masterclass: {
    "8-14": { basic: 150, premium: 160 },
    "15-19": { basic: 140, premium: 150 },
    "20-29": { basic: 130, premium: 140 },
    "30+": { basic: 120, premium: 130 },
  },
  omakase: {
    "8-14": { premium: 350 },
    "15-19": { premium: 300 },
  },
  wedding: {
    "20-29": { basic: 3000, premium: 3500 },
    "30+": { basic: 3500, premium: 4000 },
  },
};

/** Usługi wyceniane za całe wydarzenie, a nie za osobę. */
export const PRICED_PER_EVENT: readonly OfferId[] = ["wedding"];

const tiers = (id: OfferId) => Object.values(PRICING[id]);
export const minPrice = (id: OfferId) => Math.min(...tiers(id).map((t) => t.basic ?? t.premium));
export const maxPrice = (id: OfferId) => Math.max(...tiers(id).map((t) => t.premium));
