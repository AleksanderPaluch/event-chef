import { useEffect } from "react";
import { ContactForm } from "../components/ContactForm/ContactForm";
import { Hero } from "../components/Hero/Hero";
import { Gallery } from "../components/Gallery/Gallery";
import { Intro } from "../components/Intro/Intro";
import { Offer } from "../components/Offer/Offer";
import { smoothScrollTo } from "../components/helpers";
import { Footer } from "../components/Footer/Footer";
import { AboutSection } from "../components/AboutUs/AboutUs";
import { useLanguage } from "../components/Translations/useLanguage";
import { HeroTranslations } from "../components/Translations/HeroTranslations";
import { PAGES } from "../data/pages";

export default function HomePage() {
  const { lang } = useLanguage();
  const t = HeroTranslations[lang];

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash) {
      setTimeout(() => {
        smoothScrollTo(hash);
      }, 100);
    }
  }, []);

  const heading = {
    en: (
      <>
      A sushi experience  <br /> brought to
        <span className="text-amber-500 dark:text-amber-400"> Your</span> space
      </>
    ),
    pl: (
      <>
        Sushi tworzone
        <br />w <span className="text-amber-500 dark:text-amber-400">Twojej</span> przestrzeni
      </>
    ),
  };

  return (
    <>
      <Hero
        image={PAGES.home.hero.desktop}
        mobileImage={PAGES.home.hero.mobile}
        alt={lang === "pl" ? "Szef kuchni przygotowuje sushi na żywo przy stanowisku" : "Chef preparing sushi live at the station"}
        eyebrow={t.eyebrow}
        heading={heading[lang]}
        subtitle={t.subtitle}
      />
      <Intro />
      <AboutSection />
      <Gallery />
      <Offer />
      <ContactForm />
      <Footer />
    </>
  );
}