import { Link } from "react-router-dom";
import { ContactForm } from "../components/ContactForm/ContactForm";
import { FAQ } from "../components/FAQ/FAQ";
import { Footer } from "../components/Footer/Footer";
import { Hero } from "../components/Hero/Hero";
import { Motion } from "../components/Motion/Motion";
import { PriceTable } from "../components/PriceTable/PriceTable";
import { OfferTranslations } from "../components/Translations/OfferTranslations";
import { useLanguage } from "../components/Translations/useLanguage";
import { PAGES, type ServicePageId } from "../data/pages";
import { SERVICE_PAGES } from "../data/servicePages";

const headingClass = "text-3xl font-light tracking-tight md:text-4xl text-heading";

export default function ServicePage({ id }: { id: ServicePageId }) {
  const { lang } = useLanguage();
  const { hero, [lang]: meta } = PAGES[id];
  const page = SERVICE_PAGES[id][lang];
  const [before, accent, after] = page.heading;
  const offers = OfferTranslations[lang];

  return (
    <>
      <Hero
        image={hero.desktop}
        mobileImage={hero.mobile}
        alt={page.heroAlt}
        eyebrow={page.eyebrow}
        heading={
          <>
            {before} <span className="text-amber-500 dark:text-amber-400">{accent}</span> {after}
          </>
        }
      />

      <main className="px-6 mx-auto pt-28 md:px-12 max-w-7xl">
        <Motion>
          <p className="max-w-3xl text-xl font-light leading-relaxed md:text-2xl text-heading">
            {meta.lead}
          </p>
        </Motion>

        {page.sections.map((section) => (
          <section
            key={section.title}
            className="grid gap-6 pt-16 mt-16 border-t border-subtle md:grid-cols-2 md:gap-16"
          >
            <Motion>
              <h2 className={headingClass}>{section.title}</h2>
            </Motion>
            <div>
              {section.text && (
                <p className="mb-6 text-base leading-relaxed text-body">{section.text}</p>
              )}
              {section.items && (
                <ul className="space-y-4">
                  {section.items.map((item) => (
                    <li key={item} className="flex gap-4 text-base leading-relaxed text-body">
                      <span className="w-4 h-px mt-3 shrink-0 bg-amber-500 dark:bg-amber-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ))}

        <section className="grid gap-6 pt-16 mt-16 border-t border-subtle md:grid-cols-2 md:gap-16">
          <div>
            <Motion>
              <h2 className={headingClass}>{offers.heading}</h2>
            </Motion>
            <p className="max-w-md mt-6 text-base leading-relaxed text-muted">
              {offers.description}
            </p>
          </div>
          <div>
            {page.prices.map((offerId) => (
              <PriceTable key={offerId} id={offerId} />
            ))}
          </div>
        </section>

        <section className="grid gap-6 pt-16 mt-16 border-t border-subtle md:grid-cols-2 md:gap-16">
          <Motion>
            <h2 className={headingClass}>{lang === "pl" ? "Zobacz też" : "See also"}</h2>
          </Motion>
          <ul className="space-y-4">
            {page.related.map((link) => (
              <li key={link.page}>
                <Link
                  to={PAGES[link.page][lang].path}
                  className="underline text-heading underline-offset-4 decoration-zinc-400 dark:decoration-zinc-600 hover:decoration-zinc-900 dark:hover:decoration-zinc-100"
                >
                  {link.text}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <FAQ items={page.faq} />
      </main>

      <ContactForm />
      <Footer />
    </>
  );
}
