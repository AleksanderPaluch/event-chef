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
import { IntroTranslations } from "../src/components/Translations/IntroTranslations";
import { OfferTranslations } from "../src/components/Translations/OfferTranslations";
import { DESKTOP_QUERY, desktopSizes, mobileSizes } from "../src/data/heroSizes";
import {
  PAGES,
  PAGE_IDS,
  SERVICE_PAGE_IDS,
  SITE,
  absoluteUrl,
  alternates,
  type PageId,
  type PageMeta,
  type ServicePageId,
} from "../src/data/pages";
import {
  PRICE_LABELS,
  PRICING,
  formatPrice,
  fromPrice,
  hasBasic,
  minPrice,
  type OfferId,
} from "../src/data/pricing";
import { PRIVACY_POLICY } from "../src/data/privacyPolicy";
import { SERVICE_PAGES, type FAQItem, type ServiceSection } from "../src/data/servicePages";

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
    offer: "Nasza oferta",
    included: "W cenie",
    faq: "Najczęściej zadawane pytania",
    seeAlso: "Zobacz też",
    locale: "pl_PL",
  },
  en: {
    area: "Warsaw and the surrounding area, events across all of Poland",
    areaLabel: "Service area",
    contact: "Contact",
    phone: "Phone",
    offer: "What we offer",
    included: "Included",
    faq: "Frequently asked questions",
    seeAlso: "See also",
    locale: "en_GB",
  },
} as const;

/* ============================== POMOCNICZE ============================== */

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const list = (items: readonly string[]) => `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
const link = (id: PageId, lang: Lang, text?: string) => {
  const meta = PAGES[id][lang];
  return `<a href="${meta.path}">${esc(text ?? meta.label)}</a>`;
};
const isServicePage = (id: PageId): id is ServicePageId => (SERVICE_PAGE_IDS as PageId[]).includes(id);

function priceTable(id: OfferId, lang: Lang) {
  const t = PRICE_LABELS[lang];
  const { per, tiers } = PRICING[id];
  const basic = hasBasic(id);
  const price = (value?: number) => (value === undefined ? "—" : formatPrice(value, lang));
  const rows = tiers.map((tier) =>
    tier.premium === undefined
      ? `<tr><td>${tier.group[lang]}</td><td${basic ? ' colspan="2"' : ""}>${t.individual}</td></tr>`
      : `<tr><td>${tier.group[lang]}</td>${basic ? `<td>${price(tier.basic)}</td>` : ""}<td>${price(tier.premium)}</td></tr>`,
  );
  return `<table><tr><th>${t.guests}</th>${basic ? "<th>Basic</th>" : ""}<th>Premium</th></tr>${rows.join("")}</table><p>${t[per]}</p>`;
}

const navHtml = (lang: Lang) =>
  `<nav>${PAGE_IDS.map((id) => link(id, lang))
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

// Zanim wczyta się aplikacja, tekst dla wyszukiwarek przykrywa czarne tło, żeby nie migał przy wejściu.
// Gdy strona ładuje się dłużej niż 6 s albo JavaScript jest wyłączony, tło znika i tekst da się czytać.
const COVER = `#seo-static::before{content:"";position:fixed;inset:0;z-index:1;background:#000;animation:seo-cover 0s 6s forwards}@keyframes seo-cover{to{visibility:hidden}}`;

const STYLE = `<style>${COVER}#seo-static{max-width:860px;margin:0 auto;padding:48px 20px;font-family:Manrope,system-ui,sans-serif;color:#d6d3d1;background:#000;line-height:1.6}#seo-static h1,#seo-static h2,#seo-static h3{color:#fafaf9;line-height:1.25}#seo-static a{color:#f59e0b}#seo-static table{border-collapse:collapse;margin:8px 0 16px}#seo-static td,#seo-static th{border-bottom:1px solid #292524;padding:6px 14px 6px 0;text-align:left}</style><noscript><style>#seo-static::before{display:none}</style></noscript>`;

/* ============================== JSON-LD ============================== */

const AREA_SERVED = [
  { "@type": "City", name: "Warszawa" },
  { "@type": "Country", name: "Polska" },
];

// Ceny są podawane jako „od”, dlatego bez ceny maksymalnej.
const priceSpec = (id: OfferId) => ({
  "@type": PRICING[id].per === "event" ? "PriceSpecification" : "UnitPriceSpecification",
  priceCurrency: "PLN",
  minPrice: minPrice(id),
  ...(PRICING[id].per === "event" ? {} : { unitText: "osoba" }),
});

const OFFER_PAGES: Record<OfferId, PageId> = {
  live: "catering",
  masterclass: "workshops",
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
  legalName: "EVENT CHEF OLEKSANDR PALYUKH",
  taxID: "1132906399",
  founder: { "@type": "Person", name: "Aleksander Paluch", jobTitle: "Szef kuchni i właściciel" },
  address: { "@type": "PostalAddress", addressLocality: "Zielonka", postalCode: "05-220", addressCountry: "PL" },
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
  const service = isServicePage(id) ? SERVICE_PAGES[id][lang] : undefined;
  const offerId = service?.prices[0];
  const faq = service?.faq ?? [];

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
  const cards = IntroTranslations[lang].cards;
  const years = about.stats[2];
  return `<h1>${esc(meta.h1)}</h1>
<p>${esc(meta.lead)}</p>
<p>${t.areaLabel}: ${t.area}.</p>
<section><h2>${t.offer}</h2>
${SERVICE_PAGE_IDS.map((id) => {
  const offerId = SERVICE_PAGES[id][lang].prices[0];
  return `<h3>${link(id, lang)}</h3><p>${esc(cards[id])}</p><p>${lang === "pl" ? "Cena" : "Price"}: ${fromPrice(minPrice(offerId), PRICING[offerId].per, lang)}</p>`;
}).join("\n")}
</section>
<section><h2>${esc(about.eyebrow)}</h2><p>${esc(about.description)} ${esc(years.label)}: ${years.num}+ ${lang === "pl" ? "lat" : "years"}.</p></section>
<section><h2>${esc(offers.heading)}</h2><p>${esc(offers.description)}</p>
${offers.offers.map((o) => `<h3>${esc(o.title)} — ${esc(o.callout)}</h3><p>${t.included}: ${o.features.map(esc).join(", ")}.</p>${priceTable(o.id, lang)}`).join("\n")}
</section>`;
}

const sectionsHtml = (sections: ServiceSection[]) =>
  sections
    .map((s) => `<section><h2>${esc(s.title)}</h2>${s.text ? `<p>${esc(s.text)}</p>` : ""}${s.items ? list(s.items) : ""}</section>`)
    .join("\n");

function serviceBody(id: ServicePageId, lang: Lang, meta: PageMeta) {
  const page = SERVICE_PAGES[id][lang];
  const offers = OfferTranslations[lang];
  return `<h1>${esc(meta.h1)}</h1>
<p>${esc(meta.lead)}</p>
${sectionsHtml(page.sections)}
<section><h2>${esc(offers.heading)}</h2>${page.prices.map((p) => priceTable(p, lang)).join("")}<p>${esc(offers.description)}</p></section>
<section><h2>${LABELS[lang].seeAlso}</h2><ul>${page.related.map((r) => `<li>${link(r.page, lang, r.text)}</li>`).join("")}</ul></section>
${faqHtml(page.faq, lang)}`;
}

function privacyBody(lang: Lang, meta: PageMeta) {
  const { updated, sections } = PRIVACY_POLICY[lang];
  return `<h1>${esc(meta.h1)}</h1>
<p>${esc(updated)}</p>
${sectionsHtml(sections)}`;
}

function body(id: PageId, lang: Lang, meta: PageMeta) {
  const content = isServicePage(id)
    ? serviceBody(id, lang, meta)
    : id === "privacy"
      ? privacyBody(lang, meta)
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
  const desktop = files.get(id);
  const portrait = files.get(`${id}-mobile`);
  const tag = (variants: { width: number; url: string }[] | undefined, media: string, sizes: string) =>
    variants
      ? `\n    <link rel="preload" as="image" type="image/webp" media="${media}" imagesrcset="${variants.map((v) => `${v.url} ${v.width}w`).join(", ")}" imagesizes="${sizes}" fetchpriority="high" />`
      : "";
  return (
    tag(desktop, DESKTOP_QUERY, desktopSizes(id)) +
    tag(portrait ?? desktop, `not all and ${DESKTOP_QUERY}`, mobileSizes(Boolean(portrait)))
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
        // Identyczne pliki (np. karta i zdjęcie główne) Vite łączy w jeden, z kilkoma nazwami źródłowymi
        const match = file.originalFileNames
          .map((name) => name.match(/assets\/photos\/hero-(.+)-(\d+)\.webp$/))
          .find(Boolean);
        if (!match) continue;
        const variants = heroFiles.get(match[1]) ?? [];
        variants.push({ width: Number(match[2]), url: `/${file.fileName}` });
        heroFiles.set(match[1], variants.sort((a, b) => a.width - b.width));
      }

      const pages = PAGE_IDS.flatMap((id) =>
        (["pl", "en"] as const).map((lang) => ({ id, lang, meta: PAGES[id][lang] })),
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
