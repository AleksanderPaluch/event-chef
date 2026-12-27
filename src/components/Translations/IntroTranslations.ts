import type { Lang } from "./FormTranslations";


export const IntroTranslations = {
  en: {
    heading1: "We create exceptional sushi",
    heading2: "at",
    heading2Accent: "Your",
    heading3: "event",
    description:
      "We arrive, set up our station and serve fresh sushi right in front of your guests. This isn't just catering — it's an experience.",
    cta: "See details",
    cards: {
      catering: "Birthdays, house parties and garden receptions. The chef makes sushi in front of your guests and serves it straight away.",
      corporate: "Conferences, product launches, Christmas parties. A station that feeds your guests and gets them talking.",
      workshops: "Your team or friends roll sushi with a sushi master, then eat it together.",
      wedding: "A live station or a buffet, with a menu agreed with the couple.",
      omakase: "An exclusive dinner. A signature menu and the finest ingredients.",
    },
  },
  pl: {
    heading1: "Tworzymy wyjątkowe sushi",
    heading2: "na",
    heading2Accent: "Twoim",
    heading3: "wydarzeniu",
    description:
      "Przyjeżdżamy, przygotowujemy stanowisko i serwujemy świeże sushi na oczach Twoich gości. To nie tylko catering — to doświadczenie.",
    cta: "Zobacz szczegóły",
    cards: {
      catering: "Urodziny, domówki i przyjęcia w ogrodzie. Szef kuchni przygotowuje sushi na oczach gości i od razu je podaje.",
      corporate: "Konferencje, premiery, wigilie. Stanowisko, które karmi gości i zachęca do rozmowy.",
      workshops: "Zespół lub znajomi zwijają sushi pod okiem sushi mastera, a potem wspólnie je zjadają.",
      wedding: "Stanowisko na żywo albo bufet, z menu ustalonym z parą młodą.",
      omakase: "Ekskluzywna kolacja. Autorskie menu i najwyższej jakości składniki.",
    },
  },
} as const;

export type IntroT = typeof IntroTranslations[Lang];