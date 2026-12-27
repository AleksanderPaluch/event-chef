import { Link } from "react-router-dom";
import { PAGES, SERVICE_PAGE_IDS, type ServicePageId } from "../../data/pages";
import { IntroTranslations } from "../Translations/IntroTranslations";
import { Photo } from "../Photo/Photo";
import { Reveal } from "../Reveal/Reveal";
import { useLanguage } from "../Translations/useLanguage";

/** Dwie główne usługi dostają szerokie karty, pozostałe trzy węższe. */
const isWide = (id: ServicePageId) => id === "catering" || id === "corporate";

export const Intro = () => {
  const { lang } = useLanguage();
  const t = IntroTranslations[lang];

  return (
    <section className="section-padding">
      <div className="max-w-3xl mb-16">
        <h2 className="text-2xl md:text-4xl lg:text-5xl font-light leading-[1.15] text-heading mb-6 tracking-tight">
          {t.heading1}
          <br />
          <span className="text-4xl md:text-5xl lg:text-6xl">
            {t.heading2} <span className="text-accent">{t.heading2Accent}</span> {t.heading3}
          </span>
        </h2>
        <p className="max-w-lg text-base leading-relaxed text-muted">{t.description}</p>
      </div>

      <div className="mb-16 divider" />

      <div className="grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-6">
        {SERVICE_PAGE_IDS.map((id, i) => (
          <Reveal
            key={id}
            // Karty w jednym rzędzie pojawiają się po kolei
            delay={(isWide(id) ? i : i - 2) * 0.12}
            className={isWide(id) ? "md:col-span-3" : "md:col-span-2"}
          >
            <Link to={PAGES[id][lang].path} className="block group">
              <div
                className={`overflow-hidden rounded-lg mb-6 aspect-[4/3] ${isWide(id) ? "" : "md:aspect-[4/5]"}`}
              >
                <Photo
                  name={`card-${id}`}
                  alt={PAGES[id][lang].h1}
                  sizes={isWide(id) ? "(min-width: 768px) 520px, 100vw" : "(min-width: 768px) 340px, 100vw"}
                  className="transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <h3 className="mb-3 text-3xl font-light tracking-tight text-heading">
                {PAGES[id][lang].label}
              </h3>
              <p className="mb-5 text-base leading-relaxed text-body">{t.cards[id]}</p>
              <span className="underline text-heading underline-offset-4 decoration-zinc-400 dark:decoration-zinc-600 group-hover:decoration-zinc-900 dark:group-hover:decoration-zinc-100">
                {t.cta}
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
};
