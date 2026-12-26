import { ReactLenis } from "lenis/react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useSyncExternalStore } from "react";
import { Button } from "../Button/Button";
import { HeroTranslations } from "../Translations/HeroTranslations";
import { useLanguage } from "../Translations/LanguageContext";
import { DESKTOP_QUERY, DESKTOP_SIZES, mobileSizes } from "../../data/heroSizes";
import { heroSource } from "./heroImages";

const SECTION_HEIGHT = 150;

export interface HeroProps {
  /** Nazwa zdjęcia z src/assets/hero (bez szerokości i rozszerzenia) */
  image: string;
  alt: string;
  eyebrow?: string;
  heading: React.ReactNode;
  subtitle?: string;
  mobileImage?: string;
}

const subscribe = (onChange: () => void) => {
  const mq = window.matchMedia(DESKTOP_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};

// Odczyt od razu przy pierwszym renderze — dzięki temu pobiera się tylko jedno zdjęcie.
const useIsDesktop = () =>
  useSyncExternalStore(subscribe, () => window.matchMedia(DESKTOP_QUERY).matches);

const HeroContent = ({ eyebrow, heading, subtitle }: Omit<HeroProps, "image" | "alt">) => {
  const { lang } = useLanguage();
  const t = HeroTranslations[lang];

  return (
    <div className="absolute left-0 z-10 w-full max-w-4xl px-2 bottom-32 md:bottom-16 lg:bottom-52 md:px-12 lg:px-20">
      {eyebrow && (
        <span className="uppercase tracking-[0.4em] text-amber-500 dark:text-amber-400 text-sm font-semibold">
          {eyebrow}
        </span>
      )}

      <h1 className="mt-4 text-4xl leading-tight lg:mt-5 md:text-5xl lg:text-[67px] text-zinc-100">
        {heading}
      </h1>

      <div className="w-16 h-px mt-6 lg:mt-8 bg-amber-500/60" />

      {subtitle && (
        <p className="mx-auto mt-32 font-semibold tracking-wide uppercase text-[12px] w-fit md:text-sm md:mt-6 text-zinc-300 md:mx-0">
          {subtitle}
        </p>
      )}

      <div className="max-w-lg mt-4 lg:mt-7">
        <Button order text={t.cta} />
      </div>
    </div>
  );
};

const HeroMobile = ({ image, mobileImage, alt, ...contentProps }: HeroProps) => (
  <section id="home" className="relative h-[100svh] w-full">
    <img
      {...heroSource(mobileImage || image)}
      sizes={mobileSizes(Boolean(mobileImage))}
      alt={alt}
      fetchPriority="high"
      className="absolute inset-0 object-cover object-bottom w-full h-full"
    />
    <div className="absolute bottom-0 left-0 right-0 h-1/4 bg-gradient-to-b dark:from-black/0 dark:to-black" />
    <div className="absolute inset-0 bg-black/30 dark:bg-black/40" />
    <HeroContent {...contentProps} />
  </section>
);

const CenterImage = ({ image, alt, ...contentProps }: HeroProps) => {
  const { scrollY } = useScroll();
  const scale = useTransform(scrollY, [0, SECTION_HEIGHT + 500], [1, 1.6]);

  return (
    <div className="sticky top-0 h-[115svh] w-full overflow-hidden">
      <motion.img
        {...heroSource(image)}
        sizes={DESKTOP_SIZES}
        alt={alt}
        fetchPriority="high"
        className="absolute bottom-0 left-0 w-full h-auto origin-bottom"
        style={{ scale }}
      />
      <div className="absolute bottom-0 left-0 right-0 h-1/4 bg-gradient-to-b dark:from-black/0 dark:to-black" />
      <HeroContent {...contentProps} />
      <div className="absolute inset-0 bg-black/30 dark:bg-black/40" />
    </div>
  );
};

const HeroDesktop = (props: HeroProps) => (
  <section
    style={{ height: `calc(${SECTION_HEIGHT}px + 100svh)` }}
    className="relative w-full"
  >
    <CenterImage {...props} />
  </section>
);

export const Hero = (props: HeroProps) => {
  const isDesktop = useIsDesktop();

  if (!isDesktop) return <HeroMobile {...props} />;

  return (
    <div id="Home" className="overflow-x-hidden">
      <ReactLenis root options={{ lerp: 0.05, syncTouch: true }}>
        <HeroDesktop {...props} />
      </ReactLenis>
    </div>
  );
};