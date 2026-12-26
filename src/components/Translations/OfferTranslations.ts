import type { OfferId } from "../../data/pricing";
import type { Lang } from "./FormTranslations";

/** Ceny są w src/data/pricing.ts — tutaj tylko teksty. */
export interface OfferData {
  id: OfferId;
  title: string;
  callout: string;
  features: string[];
}

interface OfferTranslation {
  heading: string;
  description: string;
  includes: string;
  cta: string;
  offers: OfferData[];
}

export const OfferTranslations: Record<Lang, OfferTranslation> = {
  en: {
    heading: "Pricing",
    description:
      "Prices are indicative and may vary depending on location, number of guests and individual arrangements.",
    includes: "What's included",
    cta: "Ask for a quote",
    offers: [
      {
        id: "live",
        title: "Sushi live cooking",
        callout: "Sushi catering and corporate events",
        features: [
          "Custom menu",
          "Premium ingredients",
          "Full culinary organisation",
        ],
      },
      {
        id: "masterclass",
        title: "Sushi workshop",
        callout: "Masterclass",
        features: [
          "Interactive demonstration",
          "Step-by-step instruction",
          "Tasting of prepared dishes",
        ],
      },
      {
        id: "omakase",
        title: "Omakase",
        callout: "Exclusive dinner",
        features: [
          "Signature Omakase menu",
          "Seasonal top-quality ingredients",
          "Personal chef service",
        ],
      },
      {
        id: "wedding",
        title: "Weddings",
        callout: "Wedding catering",
        features: [
          "Special wedding menu",
          "Sushi buffet style",
          "Nationwide delivery across Poland",
        ],
      },
    ],
  },
  pl: {
    heading: "Cennik",
    description:
      "Ceny mają charakter orientacyjny i mogą się różnić w zależności od lokalizacji, liczby gości oraz indywidualnych ustaleń.",
    includes: "Co zawiera",
    cta: "Zapytaj o wycenę",
    offers: [
      {
        id: "live",
        title: "Sushi na żywo",
        callout: "Catering sushi i event firmowy",
        features: [
          "Indywidualne menu",
          "Produkty premium",
          "Pełna organizacja kulinarna",
        ],
      },
      {
        id: "masterclass",
        title: "Warsztaty sushi",
        callout: "Masterclass",
        features: [
          "Interaktywny pokaz",
          "Nauka krok po kroku",
          "Degustacja przygotowanych dań",
        ],
      },
      {
        id: "omakase",
        title: "Omakase",
        callout: "Ekskluzywna kolacja",
        features: [
          "Autorskie menu Omakase",
          "Sezonowe składniki najwyższej jakości",
          "Indywidualny serwis szefa",
        ],
      },
      {
        id: "wedding",
        title: "Wesela",
        callout: "Catering weselny",
        features: [
          "Specjalne menu weselne",
          "Sushi w formie bufetu",
          "Realizacja na terenie całej Polski",
        ],
      },
    ],
  },
};
