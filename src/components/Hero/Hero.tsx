import { ReactLenis } from "lenis/react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useSyncExternalStore } from "react";
import { Button } from "../Button/Button";
import { HeroTranslations } from "../Translations/HeroTranslations";
import { useLanguage } from "../Translations/useLanguage";
import type { PageId } from "../../data/pages";
import { DESKTOP_QUERY, FADED_HERO, desktopSizes, mobileSizes } from "../../data/heroSizes";
import { photoSource } from "../Photo/photos";

export interface HeroProps {
  /** Zdjęcie hero-<page> (i opcjonalnie hero-<page>-mobile) z src/assets/photos */
  page: PageId;
  alt: string;
  eyebrow?: string;
  heading: React.ReactNode;
  subtitle?: string;
}

const useMediaQuery = (query: string) =>
  useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
  );

const HeroContent = ({ eyebrow, heading, subtitle }: Omit<HeroProps, "page" | "alt">) => {
  const { lang } = useLanguage();
  const t = HeroTranslations[lang];

  return (
    <div className="absolute inset-x-0 z-10 page-width max-w-7xl bottom-32 md:bottom-16 lg:bottom-20">
      {eyebrow && (
        <span className="uppercase tracking-[0.4em] text-amber-400 text-sm font-bold">
          {eyebrow}
        </span>
      )}

      {/* Krótkie linijki, żeby tekst nie zasłaniał zdjęcia */}
      <h1 className="max-w-[11em] text-balance mt-4 text-4xl leading-tight lg:mt-5 md:text-5xl lg:text-[67px] text-white">
        {heading}
      </h1>

      <div className="w-16 h-px mt-6 lg:mt-8 bg-amber-400" />

      {subtitle && (
        <p className="mx-auto mt-32 font-semibold tracking-wide uppercase text-[12px] w-fit md:text-sm md:mt-6 text-white md:mx-0">
          {subtitle}
        </p>
      )}

      <div className="max-w-lg mt-4 lg:mt-7">
        <Button order text={t.cta} />
      </div>
    </div>
  );
};

// Przyciemnienie na tablecie i komputerze. Jasne zdjęcie warsztatów potrzebuje mocniejszego, żeby tekst był czytelny.
const DIM: Partial<Record<PageId, string>> = { omakase: "md:bg-black/10", workshops: "md:bg-black/35" };

// Tablet i komputer: prawie kwadratowe zdjęcie na środku, po bokach czerń.
// Dłuższe przejście po lewej (pod tekstem), krótsze po prawej.
const FADE =
  "md:left-1/2 md:right-auto md:-translate-x-1/2 md:w-full md:max-w-7xl md:[mask-image:linear-gradient(to_right,transparent,rgb(0_0_0/0.15)_5%,rgb(0_0_0/0.55)_13%,#000_22%,#000_90%,transparent)]";

const HeroPhoto = ({ page, alt }: Pick<HeroProps, "page" | "alt">) => {
  const landscape = photoSource(`hero-${page}`);
  const portrait = photoSource(`hero-${page}-mobile`);
  const mobile = portrait ?? landscape;

  // Zoom przy przewijaniu, tylko na tablecie i komputerze
  const isDesktop = useMediaQuery(DESKTOP_QUERY);
  const reducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const scale = useTransform(scrollY, [0, 650], [1, 1.6]);

  if (!mobile) return <div className="absolute inset-0 bg-zinc-500" />;

  return (
    <div className={`absolute inset-0 overflow-hidden ${FADED_HERO.includes(page) ? FADE : ""}`}>
      <picture>
        {landscape && (
          <source media={DESKTOP_QUERY} srcSet={landscape.srcSet} sizes={desktopSizes(page)} />
        )}
        <motion.img
          {...mobile}
          sizes={mobileSizes(Boolean(portrait))}
          alt={alt}
          fetchPriority="high"
          style={{ scale: isDesktop && !reducedMotion ? scale : 1 }}
          className="absolute inset-0 object-cover w-full h-full origin-bottom object-[50%_30%]"
        />
      </picture>
    </div>
  );
};

export const Hero = ({ page, alt, ...contentProps }: HeroProps) => {
  const smoothScroll = useMediaQuery("(min-width: 1024px)");

  return (
    <>
      {smoothScroll && <ReactLenis root options={{ lerp: 0.05, syncTouch: true }} />}
      {/* Na pionowym tablecie niżej, żeby poziome zdjęcie nie traciło boków */}
      <section
        id="home"
        className="relative w-full h-[100svh] md:portrait:h-[70svh] overflow-hidden bg-black"
      >
        <HeroPhoto page={page} alt={alt} />
        <div
          className={`absolute inset-0 bg-black/40 ${DIM[page] ?? "md:bg-black/20"}`}
        />
        {/* Ciemniej pod tekstem, w lewym dolnym rogu */}
        <div className="absolute inset-0 bg-gradient-to-tr from-black/70 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-1/4 bg-gradient-to-b dark:from-black/0 dark:to-black" />
        {/* Ciemniejsza góra, żeby menu było czytelne na jasnym zdjęciu */}
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/60 to-transparent" />
        <HeroContent {...contentProps} />
      </section>
    </>
  );
};
