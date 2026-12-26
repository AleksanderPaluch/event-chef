import { PAGES, SERVICE_PAGE_IDS } from "../../data/pages";
import type { Lang } from "./FormTranslations";

interface NavLinkData {
  text: string;
  href: string;
  type: "page" | "section";
}

const pageLinks = (lang: Lang): NavLinkData[] =>
  SERVICE_PAGE_IDS.map((id) => ({
    // W menu krócej, żeby wszystko zmieściło się w jednej linii
    text: id === "omakase" ? "Omakase" : PAGES[id][lang].label,
    href: PAGES[id][lang].path,
    type: "page",
  }));

export const NavTranslations: Record<
  Lang,
  { openMenu: string; closeMenu: string; links: NavLinkData[] }
> = {
  en: {
    openMenu: "Open menu",
    closeMenu: "Close menu",
    links: [
      { text: "Home", href: PAGES.home.en.path, type: "page" },
      ...pageLinks("en"),
      { text: "Pricing", href: "offer", type: "section" },
      { text: "Plan your event", href: "contact", type: "section" },
    ],
  },
  pl: {
    openMenu: "Otwórz menu",
    closeMenu: "Zamknij menu",
    links: [
      { text: "Home", href: PAGES.home.pl.path, type: "page" },
      ...pageLinks("pl"),
      { text: "Cennik", href: "offer", type: "section" },
      { text: "Zaplanuj swój event", href: "contact", type: "section" },
    ],
  },
};
