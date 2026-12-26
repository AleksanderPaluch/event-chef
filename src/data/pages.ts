/**
 * Lista wszystkich adresów strony: tytuły, opisy i nagłówki dla wyszukiwarek.
 * Korzysta z niej aplikacja (App, Seo, przełącznik języka) i seo/prerender.ts (HTML, sitemap).
 *
 * Po dodaniu nowego adresu dopisz go w vercel.json (rewrites), a po zmianie starego dodaj tam przekierowanie.
 */
import type { Lang } from "../components/Translations/FormTranslations";
import { minPrice } from "./pricing";

export const SITE = "https://eventchef.pl";

export type ServicePageId = "catering" | "corporate" | "workshops" | "wedding" | "omakase";
export type PageId = "home" | ServicePageId;

export interface PageMeta {
  path: string;
  /** Krótka nazwa do linków */
  label: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
}

interface PageEntry {
  /** Nazwy zdjęć z src/assets/hero */
  hero: { desktop: string; mobile?: string };
  pl: PageMeta;
  en: PageMeta;
}

export const PAGES: Record<PageId, PageEntry> = {
  home: {
    hero: { desktop: "home" },
    pl: {
      path: "/",
      label: "Strona główna",
      title: "Event Chef — sushi na żywo na eventy, wesela i kolacje | Warszawa",
      description:
        "Catering sushi na żywo, warsztaty sushi i kolacje omakase na eventy firmowe, wesela i przyjęcia prywatne. Przyjeżdżamy z pełnym stanowiskiem. Warszawa i cała Polska.",
      h1: "Event Chef — sushi tworzone w Twojej przestrzeni",
      lead: "Tworzymy wyjątkowe sushi na Twoim wydarzeniu. Przyjeżdżamy, przygotowujemy stanowisko i serwujemy świeże sushi na oczach Twoich gości. To nie tylko catering — to doświadczenie.",
    },
    en: {
      path: "/en",
      label: "Home",
      title: "Event Chef — live sushi for events, weddings and private dinners | Warsaw",
      description:
        "Live sushi catering, sushi workshops and omakase dinners for corporate events, weddings and private parties. We bring the full station. Warsaw and all of Poland.",
      h1: "Event Chef — a sushi experience brought to your space",
      lead: "We create exceptional sushi at your event. We arrive, set up our station and serve fresh sushi right in front of your guests. This isn't just catering — it's an experience.",
    },
  },
  catering: {
    hero: { desktop: "catering", mobile: "live-mobile" },
    pl: {
      path: "/sushi-catering-warszawa",
      label: "Sushi na żywo",
      title: "Sushi na żywo Warszawa — catering sushi z szefem kuchni | Event Chef",
      description: `Sushi na żywo i catering sushi w Warszawie z szefem kuchni na miejscu: urodziny, domówki, wieczory panieńskie i przyjęcia. Darmowy dojazd w Warszawie, od ${minPrice("live")} zł/os.`,
      h1: "Sushi na żywo w Warszawie",
      lead: "Catering sushi, w którym zamiast pudełek z dostawą przyjeżdża do Ciebie szef kuchni. Rozstawiamy stanowisko, przygotowujemy sushi na żywo i podajemy je od razu Twoim gościom.",
    },
    en: {
      path: "/en/sushi-catering-warsaw",
      label: "Sushi live cooking",
      title: "Sushi live cooking in Warsaw — catering with a chef | Event Chef",
      description: `Sushi live cooking and catering in Warsaw with a chef on site: birthdays, house and bachelorette parties. Free travel within Warsaw, from ${minPrice("live")} PLN per person.`,
      h1: "Sushi live cooking in Warsaw",
      lead: "Sushi catering where you get a chef instead of delivery boxes. We set up a station, prepare sushi live and serve it to your guests straight away.",
    },
  },
  corporate: {
    hero: { desktop: "corporate", mobile: "live-mobile" },
    pl: {
      path: "/sushi-dla-firm",
      label: "Sushi dla firm",
      title: "Sushi dla firm — eventy, konferencje, wigilie | Event Chef",
      description: `Stanowisko sushi na żywo na eventy firmowe, konferencje, targi, premiery produktów i wigilie. Bez wody i prądu po Twojej stronie. Warszawa i cała Polska, od ${minPrice("live")} zł/os.`,
      h1: "Sushi dla firm",
      lead: "Stanowisko, przy którym szef kuchni przygotowuje sushi na oczach gości, karmi uczestników i daje im powód, żeby się zatrzymać i porozmawiać. Ty zajmujesz się wydarzeniem, my jedzeniem.",
    },
    en: {
      path: "/en/corporate-sushi-catering",
      label: "Sushi for companies",
      title: "Corporate sushi catering in Warsaw — events and conferences | Event Chef",
      description: `A live sushi station for corporate events, conferences, trade fairs, product launches and Christmas parties. No water or power needed. All of Poland, from ${minPrice("live")} PLN per person.`,
      h1: "Sushi for companies",
      lead: "A station where a chef makes sushi in front of your guests feeds everyone and gives them a reason to stop and talk. You run the event, we take care of the food.",
    },
  },
  workshops: {
    hero: { desktop: "masterclass", mobile: "masterclass-mobile" },
    pl: {
      path: "/warsztaty-sushi-warszawa",
      label: "Warsztaty sushi",
      title: "Warsztaty sushi Warszawa — dla firm i grup prywatnych | Event Chef",
      description: `Warsztaty sushi pod okiem sushi mastera: integracja zespołu, urodziny, spotkanie ze znajomymi. Przywozimy produkty i narzędzia. Warszawa i cała Polska, od ${minPrice("masterclass")} zł/os.`,
      h1: "Warsztaty sushi w Warszawie",
      lead: "Uczestnicy uczą się zwijać sushi krok po kroku pod okiem sushi mastera, a na koniec wspólnie zjadają to, co przygotowali. Dla zespołów i dla grup prywatnych.",
    },
    en: {
      path: "/en/sushi-workshop-warsaw",
      label: "Sushi workshop",
      title: "Sushi workshop in Warsaw for teams and private groups | Event Chef",
      description: `A sushi workshop led by a sushi master: team building, birthdays, an evening with friends. We bring ingredients and tools. Warsaw and all of Poland, from ${minPrice("masterclass")} PLN per person.`,
      h1: "Sushi workshop in Warsaw",
      lead: "Participants learn to roll sushi step by step with a sushi master, then sit down together to eat what they made. For teams and for private groups.",
    },
  },
  wedding: {
    hero: { desktop: "live", mobile: "live-mobile" },
    pl: {
      path: "/sushi-na-wesele",
      label: "Sushi na wesele",
      title: "Sushi na wesele — stanowisko live i bufet sushi | Event Chef",
      description: `Sushi na wesele: szef kuchni przygotowuje rolki na oczach gości albo podajemy je w formie bufetu. Specjalne menu weselne, cała Polska, od ${minPrice("wedding")} zł.`,
      h1: "Sushi na wesele",
      lead: "Stanowisko sushi to atrakcja i poczęstunek w jednym. Goście patrzą, jak powstają rolki, i od razu ich próbują.",
    },
    en: {
      path: "/en/wedding-sushi",
      label: "Wedding sushi",
      title: "Wedding sushi in Poland — live station or buffet | Event Chef",
      description: `Sushi for your wedding: a chef rolls it in front of your guests, or we serve it as a buffet. A special wedding menu, anywhere in Poland, from ${minPrice("wedding")} PLN.`,
      h1: "Sushi for your wedding",
      lead: "A sushi station is entertainment and food in one. Guests watch the rolls being made and taste them right away.",
    },
  },
  omakase: {
    hero: { desktop: "omakase" },
    pl: {
      path: "/omakase",
      label: "Kolacja omakase",
      title: "Kolacja omakase z szefem sushi w Twoim miejscu | Event Chef",
      description: `Kolacja omakase w Twoim domu lub firmie: autorskie menu sushi i sashimi z sezonowych składników, przygotowywane na żywo przez szefa kuchni. Od ${minPrice("omakase")} zł/os.`,
      h1: "Kolacja omakase z szefem sushi",
      lead: "Omakase to kolacja, podczas której goście oddają się w ręce szefa kuchni. Menu powstaje na bieżąco, z najlepszych sezonowych produktów i według autorskiej wizji sushi mastera.",
    },
    en: {
      path: "/en/omakase",
      label: "Omakase dinner",
      title: "Private omakase dinner with a sushi chef in Warsaw | Event Chef",
      description: `An omakase dinner at your home or office: a signature sushi and sashimi menu of seasonal ingredients, prepared live by the chef. From ${minPrice("omakase")} PLN per person.`,
      h1: "Omakase dinner with a sushi chef",
      lead: "Omakase is a dinner where guests put themselves in the chef's hands. The menu is created on the spot from the finest seasonal ingredients and the sushi master's own vision.",
    },
  },
};

export const PAGE_IDS = Object.keys(PAGES) as PageId[];
export const SERVICE_PAGE_IDS: ServicePageId[] = ["catering", "corporate", "workshops", "wedding", "omakase"];

/* ─── Adresy i języki ─────────────────────────────────────────────────────── */

const normalize = (pathname: string) => pathname.replace(/\/+$/, "") || "/";

export const langFromPath = (pathname: string): Lang => (/^\/en(\/|$)/.test(pathname) ? "en" : "pl");

export const pageFromPath = (pathname: string): PageId | undefined => {
  const path = normalize(pathname);
  return PAGE_IDS.find((id) => PAGES[id].pl.path === path || PAGES[id].en.path === path);
};

/** Adres podstrony w danym języku. */
export const pathFor = (id: PageId, lang: Lang): string => PAGES[id][lang].path;

export const absoluteUrl = (path: string) => `${SITE}${path}`;

export const alternates = (id: PageId): { hreflang: string; href: string }[] => {
  const { pl, en } = PAGES[id];
  return [
    { hreflang: "pl", href: absoluteUrl(pl.path) },
    { hreflang: "en", href: absoluteUrl(en.path) },
    { hreflang: "x-default", href: absoluteUrl(pl.path) },
  ];
};
