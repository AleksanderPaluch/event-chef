/**
 * SEO / AI prerender dla eventchef.pl
 *
 * Po każdym `npm run build` tworzy osobny plik HTML dla każdego adresu z src/data/pages.ts
 * (polskie i angielskie) oraz sitemap.xml. Każdy plik ma:
 *  - własny tytuł, opis, adres kanoniczny, hreflang i podgląd linku (Open Graph),
 *  - dane firmy dla Google i AI (JSON-LD),
 *  - tekst oferty, cen i FAQ widoczny bez JavaScriptu.
 *
 * Gdy strona się załaduje, React podmienia ten tekst na normalny wygląd strony.
 *
 * Nie wpisuj tu treści. Wszystko pochodzi z plików, z których korzysta strona:
 *  ceny → src/data/pricing.ts, tytuły i opisy → src/data/pages.ts,
 *  podstrony usługowe → src/data/servicePages.ts, reszta → src/components/Translations.
 */
import fs from "node:fs";
import path from "node:path";
import type { Plugin, ResolvedConfig } from "vite";
import type { Lang } from "../src/components/Translations/FormTranslations";
import { AboutTranslations } from "../src/components/Translations/AboutTranslations";
import { faqData, type FAQItem } from "../src/components/Translations/FaqTranslations";
import { LiveTranslations } from "../src/components/Translations/LiveTranslations";
import { MasterclassTranslations } from "../src/components/Translations/MasterclassTranslations";
import { OfferTranslations } from "../src/components/Translations/OfferTranslations";
import { OmakaseTranslations } from "../src/components/Translations/OmakaseTranslations";
import { StickyCardsTranslations } from "../src/components/Translations/StickyCardsTranslations";
import { DESKTOP_QUERY, DESKTOP_SIZES, mobileSizes } from "../src/data/heroSizes";
import {
  OFFER_PAGE_IDS,
  PAGES,
  PAGE_IDS,
  SERVICE_PAGE_IDS,
  SITE,
  absoluteUrl,
  alternates,
  type OfferPageId,
  type PageId,
  type PageMeta,
  type ServicePageId,
} from "../src/data/pages";
import {
  PEOPLE_TABS,
  PRICED_PER_EVENT,
  PRICING,
  maxPrice,
  minPrice,
  type OfferId,
} from "../src/data/pricing";
import { SERVICE_PAGES } from "../src/data/servicePages";

/* ============================== DANE FIRMY ============================== */

/** Data ostatniej istotnej zmiany treści (sitemap.xml). Zaktualizuj po większej zmianie. */
const LAST_MODIFIED = "2026-12-26";

const OG_IMAGE = `${SITE}/og-image.jpg`;
const PHONE = "+48 519 776 124";
const PHONE_RAW = "+48519776124";
const EMAIL = "kontakt@eventchef.pl";
const INSTAGRAM = "https://www.instagram.com/eventchef.pl/";
const FACEBOOK = "https://www.facebook.com/profile.php?id=61590571448009";

const LABELS = {
  pl: {
    area: "Warszawa i okolice, realizacje na terenie całej Polski",
    areaLabel: "Obszar działania",
    contact: "Kontakt",
    phone: "Telefon",
    guests: "Liczba gości",
    from: (price: string, perEvent: boolean) => `Cena: od ${price}${perEvent ? " za wydarzenie" : " / os."}`,
    perPerson: " / os.",
    perEvent: " / wydarzenie",
    currency: "zł",
    offer: "Nasza oferta",
    more: "Więcej o naszych usługach",
    included: "W cenie",
    sampleMenu: "Przykładowe menu",
    faq: "Najczęściej zadawane pytania",
    seeAlso: "Zobacz też",
    locale: "pl_PL",
    number: "pl-PL",
  },
  en: {
    area: "Warsaw and the surrounding area, events across all of Poland",
    areaLabel: "Service area",
    contact: "Contact",
    phone: "Phone",
    guests: "Guests",
    from: (price: string, perEvent: boolean) => `Price: from ${price}${perEvent ? " per event" : " per person"}`,
    perPerson: " per person",
    perEvent: " per event",
    currency: "PLN",
    offer: "What we offer",
    more: "More about our services",
    included: "Included",
    sampleMenu: "Sample menu",
    faq: "Frequently asked questions",
    seeAlso: "See also",
    locale: "en_GB",
    number: "en-GB",
  },
} as const;

const OFFER_CONTENT = {
  live: LiveTranslations,
  masterclass: MasterclassTranslations,
  omakase: OmakaseTranslations,
};

/* ============================== POMOCNICZE ============================== */

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const money = (n: number, lang: Lang) =>
  `${n.toLocaleString(LABELS[lang].number).replace(/\s/g, " ")} ${LABELS[lang].currency}`;
const list = (items: readonly string[]) => `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
const offerText = (id: OfferId, lang: Lang) => OfferTranslations[lang].offers.find((o) => o.id === id)!;
const isPerEvent = (id: OfferId) => PRICED_PER_EVENT.includes(id);
const link = (id: PageId, lang: Lang, text?: string) => {
  const meta = PAGES[id][lang];
  return meta ? `<a href="${meta.path}">${esc(text ?? meta.label)}</a>` : "";
};
const isOfferPage = (id: PageId): id is OfferPageId => (OFFER_PAGE_IDS as PageId[]).includes(id);
const isServicePage = (id: PageId): id is ServicePageId => (SERVICE_PAGE_IDS as PageId[]).includes(id);

function priceTable(id: OfferId, lang: Lang) {
  const t = LABELS[lang];
  const unit = isPerEvent(id) ? t.perEvent : t.perPerson;
  const rows = PEOPLE_TABS.flatMap((group) => {
    const tier = PRICING[id][group];
    return tier ? [{ group: `${group.replace("-", "–")} ${OfferTranslations[lang].personSuffix}`, ...tier }] : [];
  });
  const hasBasic = rows.some((r) => r.basic);
  return `<table><tr><th>${t.guests}</th>${hasBasic ? "<th>Basic</th>" : ""}<th>Premium</th></tr>${rows
    .map(
      (r) =>
        `<tr><td>${r.group}</td>${hasBasic ? `<td>${r.basic ? money(r.basic, lang) + unit : "—"}</td>` : ""}<td>${money(r.premium, lang)}${unit}</td></tr>`,
    )
    .join("")}</table>`;
}

const navHtml = (lang: Lang) =>
  `<nav>${(["home", ...OFFER_PAGE_IDS, ...SERVICE_PAGE_IDS] as PageId[])
    .map((id) => link(id, lang))
    .filter(Boolean)
    .join(" · ")}</nav>`;

const contactHtml = (lang: Lang) => {
  const t = LABELS[lang];
  return `
<section>
  <h2>${t.contact}</h2>
  <p>${t.phone}: <a href="tel:${PHONE_RAW}">${PHONE}</a><br>
  E-mail: <a href="mailto:${EMAIL}">${EMAIL}</a><br>
  Instagram: <a href="${INSTAGRAM}">@eventchef.pl</a><br>
  ${t.areaLabel}: ${t.area}.</p>
</section>`;
};

const faqHtml = (faq: readonly FAQItem[], lang: Lang) =>
  `<section><h2>${LABELS[lang].faq}</h2>${faq.map((f) => `<h3>${esc(f.title)}</h3><p>${esc(f.answer)}</p>`).join("")}</section>`;

const STYLE = `<style>#seo-static{max-width:860px;margin:0 auto;padding:48px 20px;font-family:Manrope,system-ui,sans-serif;color:#d6d3d1;background:#000;line-height:1.6}#seo-static h1,#seo-static h2,#seo-static h3{color:#fafaf9;line-height:1.25}#seo-static a{color:#f59e0b}#seo-static table{border-collapse:collapse;margin:8px 0 16px}#seo-static td,#seo-static th{border-bottom:1px solid #292524;padding:6px 14px 6px 0;text-align:left}</style>`;

/* ============================== JSON-LD ============================== */

const AREA_SERVED = [
  { "@type": "City", name: "Warszawa" },
  { "@type": "Country", name: "Polska" },
];

const priceSpec = (id: OfferId) => ({
  "@type": isPerEvent(id) ? "PriceSpecification" : "UnitPriceSpecification",
  priceCurrency: "PLN",
  minPrice: minPrice(id),
  maxPrice: maxPrice(id),
  ...(isPerEvent(id) ? {} : { unitText: "osoba" }),
});

const OFFER_PAGES: Record<OfferId, PageId> = {
  live: "live",
  masterclass: "masterclass",
  omakase: "omakase",
  wedding: "wedding",
};

// Organization, a nie lokal gastronomiczny: firma nie ma restauracji, pracuje u klienta.
const organization = {
  "@type": "Organization",
  "@id": `${SITE}/#organization`,
  name: "Event Chef",
  alternateName: "Event Chef — sushi na żywo",
  description: PAGES.home.pl.description,
  url: SITE,
  logo: `${SITE}/apple-touch-icon.png`,
  image: OG_IMAGE,
  telephone: PHONE_RAW,
  email: EMAIL,
  founder: { "@type": "Person", name: "Aleksander Paluch", jobTitle: "Szef kuchni i właściciel" },
  address: { "@type": "PostalAddress", addressLocality: "Warszawa", addressCountry: "PL" },
  areaServed: AREA_SERVED,
  knowsLanguage: ["pl", "en"],
  sameAs: [INSTAGRAM, FACEBOOK],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Oferta Event Chef",
    itemListElement: OfferTranslations.pl.offers.map((o) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: `${o.title} — ${o.callout}`,
        url: absoluteUrl(PAGES[OFFER_PAGES[o.id]].pl.path),
      },
      priceSpecification: priceSpec(o.id),
    })),
  },
};

const website = {
  "@type": "WebSite",
  "@id": `${SITE}/#website`,
  url: SITE,
  name: "Event Chef",
  inLanguage: ["pl", "en"],
  publisher: { "@id": organization["@id"] },
};

function jsonLd(id: PageId, lang: Lang, meta: PageMeta) {
  const graph: object[] = [organization, website];
  const offerId = isOfferPage(id) ? id : isServicePage(id) ? SERVICE_PAGES[id].prices[0] : undefined;
  const faq = isOfferPage(id) ? faqData[id][lang] : isServicePage(id) ? SERVICE_PAGES[id].faq : [];

  if (offerId) {
    graph.push({
      "@type": "Service",
      name: meta.h1,
      description: meta.lead,
      url: absoluteUrl(meta.path),
      provider: { "@id": organization["@id"] },
      areaServed: AREA_SERVED,
      offers: {
        "@type": "Offer",
        priceCurrency: "PLN",
        price: minPrice(offerId),
        priceSpecification: priceSpec(offerId),
      },
    });
  }
  if (faq.length) {
    graph.push({
      "@type": "FAQPage",
      inLanguage: lang,
      mainEntity: faq.map((f) => ({
        "@type": "Question",
        name: f.title,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    });
  }
  return `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c")}</script>`;
}

/* ============================== TREŚĆ PODSTRON ============================== */

function homeBody(lang: Lang, meta: PageMeta) {
  const t = LABELS[lang];
  const offers = OfferTranslations[lang];
  const about = AboutTranslations[lang];
  const years = about.stats[2];
  const services = SERVICE_PAGE_IDS.map((id) => link(id, lang)).filter(Boolean);
  return `<h1>${esc(meta.h1)}</h1>
<p>${esc(meta.lead)}</p>
<p>${t.areaLabel}: ${t.area}.</p>
<section><h2>${t.offer}</h2>
${offers.offers
  .map((o) => {
    const page = PAGES[OFFER_PAGES[o.id]][lang];
    const name = page ? `<a href="${page.path}">${esc(o.title)}</a>` : esc(o.title);
    return `<h3>${name} — ${esc(o.callout)}</h3>${page ? `<p>${esc(page.lead)}</p>` : ""}${list(o.features)}<p>${t.from(money(minPrice(o.id), lang), isPerEvent(o.id))}</p>`;
  })
  .join("\n")}
</section>
${services.length ? `<section><h2>${t.more}</h2><ul>${services.map((s) => `<li>${s}</li>`).join("")}</ul></section>` : ""}
<section><h2>${esc(about.eyebrow)}</h2><p>${esc(about.description)} ${esc(years.label)}: ${years.num}+ ${lang === "pl" ? "lat" : "years"}.</p></section>
<section><h2>${esc(offers.heading)}</h2><p>${esc(offers.description)}</p>
${offers.offers.map((o) => `<h3>${esc(o.title)} — ${esc(o.callout)}</h3>${priceTable(o.id, lang)}`).join("\n")}
</section>`;
}

function offerBody(id: OfferPageId, lang: Lang, meta: PageMeta) {
  const t = LABELS[lang];
  const c = OFFER_CONTENT[id][lang];
  const { cards, access } = StickyCardsTranslations[lang];
  const offers = OfferTranslations[lang];
  return `<h1>${esc(meta.h1)}</h1>
<p>${esc(meta.lead)}</p>
<section><h2>${cards.process}</h2><ul>${c.cardsProcess.map((p) => `<li>${esc(p.label)} — ${esc(p.time)}</li>`).join("")}</ul></section>
<section><h2>${cards.organization}</h2>${list(c.organization)}</section>
<section><h2>${esc(cards.forWho)}</h2><h3>${esc(c.chipsTitle)}</h3>${list(c.chips)}<h3>${esc(c.secondaryChipsTitle)}</h3>${list(c.secondaryChips)}</section>
<section><h2>${t.sampleMenu}</h2>${list(c.menu)}</section>
<section><h2>${cards.access}</h2><p>${access.city}: ${access.cityLabel}. ${access.country}: ${access.countryLabel}.</p></section>
<section><h2>${esc(offers.heading)}</h2><p>${t.included}: ${offerText(id, lang).features.map(esc).join(", ")}.</p>${priceTable(id, lang)}
<p>${esc(offers.description)}</p></section>
${faqHtml(faqData[id][lang], lang)}`;
}

function serviceBody(id: ServicePageId, meta: PageMeta) {
  const page = SERVICE_PAGES[id];
  const offers = OfferTranslations.pl;
  return `<h1>${esc(meta.h1)}</h1>
<p>${esc(meta.lead)}</p>
${page.sections.map((s) => `<section><h2>${esc(s.title)}</h2>${s.text ? `<p>${esc(s.text)}</p>` : ""}${s.items ? list(s.items) : ""}</section>`).join("\n")}
<section><h2>${esc(offers.heading)}</h2>${page.prices.map((p) => priceTable(p, "pl")).join("")}<p>${esc(offers.description)}</p></section>
<section><h2>${LABELS.pl.seeAlso}</h2><ul>${page.related.map((r) => `<li>${link(r.page, "pl", r.text)}</li>`).join("")}</ul></section>
${faqHtml(page.faq, "pl")}`;
}

function body(id: PageId, lang: Lang, meta: PageMeta) {
  const content = isOfferPage(id)
    ? offerBody(id, lang, meta)
    : isServicePage(id)
      ? serviceBody(id, meta)
      : homeBody(lang, meta);
  return `<main id="seo-static">${navHtml(lang)}\n${content}\n${contactHtml(lang)}\n</main>`;
}

/* ============================== <head> ============================== */

function headTags(id: PageId, lang: Lang, meta: PageMeta) {
  const url = absoluteUrl(meta.path);
  const hreflang = alternates(id)
    .map((a) => `\n    <link rel="alternate" hreflang="${a.hreflang}" href="${a.href}" />`)
    .join("");
  return `
    <link rel="canonical" href="${url}" />${hreflang}
    <meta name="robots" content="index, follow" />
    <meta name="theme-color" content="#000000" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="${LABELS[lang].locale}" />
    <meta property="og:site_name" content="Event Chef" />
    <meta property="og:title" content="${esc(meta.title)}" />
    <meta property="og:description" content="${esc(meta.description)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${OG_IMAGE}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(meta.title)}" />
    <meta name="twitter:description" content="${esc(meta.description)}" />
    <meta name="twitter:image" content="${OG_IMAGE}" />`;
}

type HeroFiles = Map<string, { width: number; url: string }[]>;

/** Zdjęcie główne pobiera się od razu, bez czekania na JavaScript. */
function heroPreload(id: PageId, files: HeroFiles) {
  const { desktop, mobile } = PAGES[id].hero;
  const tag = (name: string, media: string, sizes: string) => {
    const variants = files.get(name);
    if (!variants) throw new Error(`[seo-prerender] Brak zdjęcia src/assets/hero/${name}-*.webp`);
    const srcset = variants.map((v) => `${v.url} ${v.width}w`).join(", ");
    return `\n    <link rel="preload" as="image" type="image/webp" media="${media}" imagesrcset="${srcset}" imagesizes="${sizes}" fetchpriority="high" />`;
  };
  return (
    tag(desktop, DESKTOP_QUERY, DESKTOP_SIZES) +
    tag(mobile ?? desktop, `not all and ${DESKTOP_QUERY}`, mobileSizes(Boolean(mobile)))
  );
}

function render(template: string, id: PageId, lang: Lang, meta: PageMeta, files: HeroFiles) {
  if (!template.includes('<div id="root"></div>'))
    throw new Error('[seo-prerender] Nie znaleziono <div id="root"></div> w index.html');
  return template
    .replace(/<html lang="[^"]*"/, `<html lang="${lang}"`)
    .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${esc(meta.title)}</title>${heroPreload(id, files)}`)
    .replace(/<meta\s+name="description"[\s\S]*?\/>/, () => `<meta name="description" content="${esc(meta.description)}" />`)
    .replace("</head>", () => `${headTags(id, lang, meta)}\n    ${jsonLd(id, lang, meta)}\n    ${STYLE}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${body(id, lang, meta)}</div>`);
}

function sitemap(pages: { id: PageId; meta: PageMeta }[]) {
  const urls = pages.map(({ id, meta }) => {
    const links = alternates(id)
      .map((a) => `\n    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}"/>`)
      .join("");
    return `  <url>\n    <loc>${absoluteUrl(meta.path)}</loc>\n    <lastmod>${LAST_MODIFIED}</lastmod>${links}\n  </url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`;
}

/* ============================== PLUGIN ============================== */

export function seoPrerender(): Plugin {
  let config: ResolvedConfig;
  return {
    name: "event-chef-seo-prerender",
    apply: "build",
    configResolved(c) {
      config = c;
    },
    writeBundle(_, bundle) {
      const outDir = path.resolve(config.root, config.build.outDir);
      const template = fs.readFileSync(path.join(outDir, "index.html"), "utf8");

      const heroFiles: HeroFiles = new Map();
      for (const file of Object.values(bundle)) {
        if (file.type !== "asset") continue;
        const match = file.originalFileNames[0]?.match(/assets\/hero\/(.+)-(\d+)\.webp$/);
        if (!match) continue;
        const variants = heroFiles.get(match[1]) ?? [];
        variants.push({ width: Number(match[2]), url: `/${file.fileName}` });
        heroFiles.set(match[1], variants.sort((a, b) => a.width - b.width));
      }

      const pages = PAGE_IDS.flatMap((id) =>
        (["pl", "en"] as const).flatMap((lang) => {
          const meta = PAGES[id][lang];
          return meta ? [{ id, lang, meta }] : [];
        }),
      );
      for (const { id, lang, meta } of pages) {
        const dir = path.join(outDir, meta.path);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, "index.html"), render(template, id, lang, meta, heroFiles));
      }
      fs.writeFileSync(path.join(outDir, "sitemap.xml"), sitemap(pages));

      // Adres bez reguły w vercel.json pokazałby Google stronę główną zamiast podstrony.
      const { rewrites } = JSON.parse(fs.readFileSync(path.join(config.root, "vercel.json"), "utf8"));
      const missing = pages
        .map((p) => p.meta.path)
        .filter((p) => p !== "/" && !rewrites.some((r: { source: string }) => r.source === p));
      if (missing.length) throw new Error(`[seo-prerender] Dopisz do vercel.json: ${missing.join(", ")}`);

      config.logger.info(`\n[seo-prerender] Gotowe: ${pages.map((p) => p.meta.path).join(", ")}, /sitemap.xml`);
    },
  };
}
