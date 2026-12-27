import { ReactLenis } from "lenis/react";
import { useSyncExternalStore } from "react";
import { Button } from "../Button/Button";
import { HeroTranslations } from "../Translations/HeroTranslations";
import { useLanguage } from "../Translations/useLanguage";
import type { PageId } from "../../data/pages";
import { DESKTOP_QUERY, DESKTOP_SIZES, mobileSizes } from "../../data/heroSizes";
import { photoRatio, photoSource } from "../Photo/photos";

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
    <div className="absolute left-0 z-10 w-full max-w-4xl px-6 bottom-32 md:px-12 md:bottom-16 lg:px-20">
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

// Zdjęcia jasne po lewej: dodatkowe przyciemnienie pod tekstem, żeby był czytelny.
const BRIGHT_LEFT: PageId[] = ["workshops", "catering"];

const HeroPhoto = ({ page, alt }: Pick<HeroProps, "page" | "alt">) => {
  const landscape = photoSource(`hero-${page}`);
  const portrait = photoSource(`hero-${page}-mobile`);
  const mobile = portrait ?? landscape;

  if (!mobile) return <div className="absolute inset-0 bg-zinc-500" />;

  return (
    <div className="absolute inset-0 overflow-hidden">
      <picture>
        {landscape && (
          <source media={DESKTOP_QUERY} srcSet={landscape.srcSet} sizes={DESKTOP_SIZES} />
        )}
        <img
          {...mobile}
          sizes={mobileSizes(Boolean(portrait))}
          alt={alt}
          fetchPriority="high"
          className="absolute inset-0 object-cover object-top w-full h-full"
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
      {/* Komputer: sekcja ma proporcje zdjęcia, więc widać je w całości, bez przycinania.
          Tylko na bardzo szerokich ekranach (limit 150svh) chowa się dół, nigdy góra.
          Tablet i telefon: zdjęcie wypełnia sekcję. */}
      <section
        id="home"
        style={{ "--ratio": photoRatio(`hero-${page}`) } as React.CSSProperties}
        className="relative w-full h-[100svh] md:portrait:h-[70svh] lg:landscape:h-auto lg:landscape:aspect-[var(--ratio)] lg:landscape:max-h-[150svh] overflow-hidden bg-black"
      >
        <HeroPhoto page={page} alt={alt} />
        <div className="absolute inset-0 bg-black/40" />
        {BRIGHT_LEFT.includes(page) && (
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 via-30% to-transparent to-60%" />
        )}
        <div className="absolute bottom-0 left-0 right-0 h-1/4 bg-gradient-to-b dark:from-black/0 dark:to-black" />
        {/* Tekst zawsze na dole pierwszego ekranu, także gdy zdjęcie jest wyższe */}
        <div className="absolute inset-x-0 top-0 h-full max-h-[100svh]">
          <HeroContent {...contentProps} />
        </div>
      </section>
    </>
  );
};
