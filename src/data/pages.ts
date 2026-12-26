/**
 * Lista wszystkich adresów strony: tytuły, opisy i nagłówki dla wyszukiwarek.
 * Korzysta z niej aplikacja (App, Seo, przełącznik języka) i seo/prerender.ts (HTML, sitemap).
 *
 * Po dodaniu nowego adresu dopisz go też w vercel.json (rewrites).
 */
import type { Lang } from "../components/Translations/FormTranslations";
import { minPrice } from "./pricing";

export const SITE = "https://eventchef.pl";

export type OfferPageId = "live" | "masterclass" | "omakase";
export type ServicePageId = "catering" | "corporate" | "workshops" | "wedding";
export type PageId = "home" | OfferPageId | ServicePageId;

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
  en?: PageMeta;
  /** Dokąd prowadzi przełącznik EN, gdy strona nie ma wersji angielskiej */
  enFallback?: PageId;
}

export const PAGES: Record<PageId, PageEntry> = {
  home: {
    hero: { desktop: "home" },
    pl: {
      path: "/",
      label: "Strona główna",
      title: "Event Chef — sushi na żywo na eventy, wesela i kolacje | Warszawa",
      description:
        "Sushi live cooking, warsztaty sushi i kolacje omakase na eventy firmowe, wesela i przyjęcia prywatne. Przyjeżdżamy z pełnym stanowiskiem. Warszawa i cała Polska.",
      h1: "Event Chef — sushi tworzone w Twojej przestrzeni",
      lead: "Tworzymy wyjątkowe sushi na Twoim wydarzeniu. Przyjeżdżamy, przygotowujemy stanowisko i serwujemy świeże sushi na oczach Twoich gości. To nie tylko catering — to doświadczenie.",
    },
    en: {
      path: "/en",
      label: "Home",
      title: "Event Chef — live sushi for events, weddings and private dinners | Warsaw",
      description:
        "Live sushi cooking, sushi workshops and omakase dinners for corporate events, weddings and private parties. We bring the full station. Warsaw and all of Poland.",
      h1: "Event Chef — a sushi experience brought to your space",
      lead: "We create exceptional sushi at your event. We arrive, set up our station and serve fresh sushi right in front of your guests. This isn't just catering — it's an experience.",
    },
  },
  live: {
    hero: { desktop: "live", mobile: "live-mobile" },
    pl: {
      path: "/live",
      label: "Live cooking",
      title: "Sushi live cooking na eventy i wesela | Event Chef Warszawa",
      description: `Sushi przygotowywane na żywo na oczach gości: eventy firmowe, wesela, urodziny. Bez potrzeby dostępu do wody i prądu. Warszawa i cała Polska, od ${minPrice("live")} zł/os.`,
      h1: "Sushi live cooking na Twoim wydarzeniu",
      lead: "Live cooking to interaktywny pokaz przygotowywania sushi na żywo, połączony z degustacją serwowaną w trakcie wydarzenia. Przyjeżdżamy, przygotowujemy stanowisko i serwujemy świeże sushi na oczach Twoich gości.",
    },
    en: {
      path: "/en/live",
      label: "Live cooking",
      title: "Live sushi cooking for events and weddings in Warsaw | Event Chef",
      description: `Sushi made live in front of your guests: corporate events, weddings, birthdays. No water or power supply needed. Warsaw and all of Poland, from ${minPrice("live")} PLN per person.`,
      h1: "Live sushi cooking at your event",
      lead: "Live cooking is an interactive sushi preparation show combined with tasting served throughout the event. We arrive, set up the station and serve fresh sushi in front of your guests.",
    },
  },
  masterclass: {
    hero: { desktop: "masterclass", mobile: "masterclass-mobile" },
    pl: {
      path: "/masterclass",
      label: "Warsztaty sushi",
      title: "Warsztaty sushi z sushi masterem (masterclass) | Event Chef Warszawa",
      description: `Praktyczne warsztaty sushi pod okiem doświadczonego sushi mastera — na urodziny, spotkania ze znajomymi i integracje. Warszawa i cała Polska, od ${minPrice("masterclass")} zł/os.`,
      h1: "Sushi masterclass — warsztaty przygotowywania sushi",
      lead: "Masterclass sushi to praktyczne warsztaty, podczas których uczestnicy uczą się przygotowywania sushi od podstaw pod okiem doświadczonego sushi mastera. Angażujące i pełne zabawy — świetne na integrację.",
    },
    en: {
      path: "/en/masterclass",
      label: "Sushi workshop",
      title: "Sushi workshop with a sushi master in Warsaw | Event Chef",
      description: `Hands-on sushi workshop led by an experienced sushi master — for team building, birthdays and groups of friends. Warsaw and all of Poland, from ${minPrice("masterclass")} PLN per person.`,
      h1: "Sushi masterclass — a hands-on sushi workshop",
      lead: "Sushi Masterclass is a hands-on workshop where participants learn to prepare sushi from scratch under the guidance of an experienced sushi master. Engaging, full of fun and perfect for team building.",
    },
  },
  omakase: {
    hero: { desktop: "omakase" },
    pl: {
      path: "/omakase",
      label: "Omakase",
      title: "Kolacja omakase z szefem sushi w Twoim miejscu | Event Chef",
      description: `Ekskluzywna kolacja omakase: autorskie menu sushi i sashimi z sezonowych składników, przygotowywane na żywo przez szefa kuchni. Warszawa i cała Polska, od ${minPrice("omakase")} zł/os.`,
      h1: "Omakase — ekskluzywna kolacja z szefem sushi",
      lead: "Omakase to ekskluzywne doświadczenie kulinarne, w którym goście oddają się w ręce szefa kuchni. Menu powstaje na bieżąco, w oparciu o najlepsze, sezonowe produkty i autorską wizję sushi mastera.",
    },
    en: {
      path: "/en/omakase",
      label: "Omakase",
      title: "Private omakase dinner with a sushi chef in Warsaw | Event Chef",
      description: `An exclusive omakase dinner at your place: a signature sushi and sashimi menu of seasonal ingredients, prepared live by the chef. Warsaw and all of Poland, from ${minPrice("omakase")} PLN per person.`,
      h1: "Omakase — an exclusive dinner with a sushi chef",
      lead: "Omakase is an exclusive culinary experience where guests put themselves entirely in the chef's hands. The menu is created on the spot, based on the finest seasonal ingredients and the sushi master's signature vision.",
    },
  },
  catering: {
    hero: { desktop: "catering", mobile: "live-mobile" },
    enFallback: "live",
    pl: {
      path: "/sushi-catering-warszawa",
      label: "Catering sushi Warszawa",
      title: "Catering sushi Warszawa — sushi na żywo u Ciebie | Event Chef",
      description: `Catering sushi w Warszawie z szefem kuchni na miejscu: stanowisko live, warsztaty lub kolacja omakase. Darmowy dojazd w Warszawie, od ${minPrice("live")} zł/os.`,
      h1: "Catering sushi w Warszawie",
      lead: "Zamiast pudełek z dostawą przyjeżdża do Ciebie szef kuchni. Rozstawiamy stanowisko, przygotowujemy sushi na miejscu i podajemy je od razu Twoim gościom.",
    },
  },
  corporate: {
    hero: { desktop: "corporate", mobile: "live-mobile" },
    enFallback: "live",
    pl: {
      path: "/sushi-na-event-firmowy",
      label: "Sushi na event firmowy",
      title: "Sushi na event firmowy, konferencję i wigilię | Event Chef",
      description: `Stanowisko sushi na żywo na konferencje, targi, premiery produktów i wigilie firmowe. Bez wody i prądu po Twojej stronie. Warszawa i cała Polska, od ${minPrice("live")} zł/os.`,
      h1: "Sushi na event firmowy",
      lead: "Stanowisko, przy którym szef kuchni przygotowuje sushi na oczach gości, karmi uczestników i daje im powód, żeby się zatrzymać i porozmawiać. Ty zajmujesz się wydarzeniem, my jedzeniem.",
    },
  },
  workshops: {
    hero: { desktop: "masterclass", mobile: "masterclass-mobile" },
    enFallback: "masterclass",
    pl: {
      path: "/warsztaty-sushi-dla-firm",
      label: "Warsztaty sushi dla firm",
      title: "Warsztaty sushi dla firm — integracja zespołu | Event Chef",
      description: `Integracja, na której zespół sam przygotowuje sushi pod okiem sushi mastera, a potem je zjada. W biurze lub innym miejscu, z produktami i narzędziami. Od ${minPrice("masterclass")} zł/os.`,
      h1: "Warsztaty sushi dla firm",
      lead: "Integracja, w której każdy ma co robić. Twój zespół uczy się zwijać sushi krok po kroku pod okiem sushi mastera, a na koniec wspólnie zjada to, co przygotował.",
    },
  },
  wedding: {
    hero: { desktop: "live", mobile: "live-mobile" },
    enFallback: "home",
    pl: {
      path: "/sushi-na-wesele",
      label: "Sushi na wesele",
      title: "Sushi na wesele — stanowisko live i bufet sushi | Event Chef",
      description: `Sushi na wesele: szef kuchni przygotowuje rolki na oczach gości albo podajemy je w formie bufetu. Specjalne menu weselne, cała Polska, od ${minPrice("wedding").toLocaleString("pl-PL").replace(/\s/g, " ")} zł.`,
      h1: "Sushi na wesele",
      lead: "Stanowisko sushi to atrakcja i poczęstunek w jednym. Goście patrzą, jak powstają rolki, i od razu ich próbują.",
    },
  },
};

export const PAGE_IDS = Object.keys(PAGES) as PageId[];
export const OFFER_PAGE_IDS: OfferPageId[] = ["live", "masterclass", "omakase"];
export const SERVICE_PAGE_IDS: ServicePageId[] = ["catering", "corporate", "workshops", "wedding"];

/* ─── Adresy i języki ─────────────────────────────────────────────────────── */

const normalize = (pathname: string) => pathname.replace(/\/+$/, "") || "/";

export const langFromPath = (pathname: string): Lang => (/^\/en(\/|$)/.test(pathname) ? "en" : "pl");

export const pageFromPath = (pathname: string): PageId | undefined => {
  const path = normalize(pathname);
  return PAGE_IDS.find((id) => PAGES[id].pl.path === path || PAGES[id].en?.path === path);
};

/** Adres podstrony w danym języku (z zastępstwem, gdy brak wersji angielskiej). */
export const pathFor = (id: PageId, lang: Lang): string => {
  const page = PAGES[id];
  if (lang === "pl") return page.pl.path;
  return page.en?.path ?? pathFor(page.enFallback ?? "home", "en");
};

export const absoluteUrl = (path: string) => `${SITE}${path}`;

/** Pary hreflang; puste, gdy strona istnieje tylko po polsku. */
export const alternates = (id: PageId): { hreflang: string; href: string }[] => {
  const { pl, en } = PAGES[id];
  if (!en) return [];
  return [
    { hreflang: "pl", href: absoluteUrl(pl.path) },
    { hreflang: "en", href: absoluteUrl(en.path) },
    { hreflang: "x-default", href: absoluteUrl(pl.path) },
  ];
};
