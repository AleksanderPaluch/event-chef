import { ReactLenis } from "lenis/react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useSyncExternalStore } from "react";
import { Button } from "../Button/Button";
import { HeroTranslations } from "../Translations/HeroTranslations";
import { useLanguage } from "../Translations/useLanguage";
import type { PageId } from "../../data/pages";
import { DESKTOP_QUERY, DESKTOP_SIZES, mobileSizes } from "../../data/heroSizes";
import { photoSource } from "../Photo/photos";

const SECTION_HEIGHT = 150;

export interface HeroProps {
  /** Zdjęcie hero-<page> (i opcjonalnie hero-<page>-mobile) z src/assets/photos */
  page: PageId;
  alt: string;
  eyebrow?: string;
  heading: React.ReactNode;
  subtitle?: string;
}

const subscribe = (onChange: () => void) => {
  const mq = window.matchMedia(DESKTOP_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};

// Odczyt od razu przy pierwszym renderze — dzięki temu pobiera się tylko jedno zdjęcie.
const useIsDesktop = () =>
  useSyncExternalStore(subscribe, () => window.matchMedia(DESKTOP_QUERY).matches);

const HeroContent = ({ eyebrow, heading, subtitle }: Omit<HeroProps, "page" | "alt">) => {
  const { lang } = useLanguage();
  const t = HeroTranslations[lang];

  return (
    <div className="absolute inset-x-0 z-10 page-width bottom-32 md:bottom-16 lg:bottom-52">
      {eyebrow && (
        <span className="uppercase tracking-[0.4em] text-amber-400 text-sm font-bold">
          {eyebrow}
        </span>
      )}

      <h1 className="mt-4 text-4xl leading-tight lg:mt-5 md:text-5xl lg:text-[67px] text-white">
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

const PLACEHOLDER = "absolute inset-0 bg-zinc-500";

const HeroMobile = ({ page, alt, ...contentProps }: HeroProps) => {
  const portrait = photoSource(`hero-${page}-mobile`);
  const source = portrait ?? photoSource(`hero-${page}`);

  return (
    <section id="home" className="relative h-[100svh] w-full">
      {source ? (
        <img
          {...source}
          sizes={mobileSizes(Boolean(portrait))}
          alt={alt}
          fetchPriority="high"
          className="absolute inset-0 object-cover object-bottom w-full h-full"
        />
      ) : (
        <div className={PLACEHOLDER} />
      )}
      <div className="absolute bottom-0 left-0 right-0 h-1/4 bg-gradient-to-b dark:from-black/0 dark:to-black" />
      <div className="absolute inset-0 bg-black/40" />
      {/* Ciemniejsza góra, żeby menu było czytelne na jasnym zdjęciu */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/60 to-transparent" />
      <HeroContent {...contentProps} />
    </section>
  );
};

const CenterImage = ({ page, alt, ...contentProps }: HeroProps) => {
  const { scrollY } = useScroll();
  const scale = useTransform(scrollY, [0, SECTION_HEIGHT + 500], [1, 1.6]);
  const source = photoSource(`hero-${page}`);

  return (
    <div className="sticky top-0 h-[115svh] w-full overflow-hidden">
      {source ? (
        <motion.img
          {...source}
          sizes={DESKTOP_SIZES}
          alt={alt}
          fetchPriority="high"
          className="absolute inset-0 object-cover object-bottom w-full h-full origin-bottom"
          style={{ scale }}
        />
      ) : (
        <div className={PLACEHOLDER} />
      )}
      <div className="absolute bottom-0 left-0 right-0 h-1/4 bg-gradient-to-b dark:from-black/0 dark:to-black" />
      <HeroContent {...contentProps} />
      <div className="absolute inset-0 bg-black/40" />
      {/* Ciemniejsza góra, żeby menu było czytelne na jasnym zdjęciu */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/60 to-transparent" />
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