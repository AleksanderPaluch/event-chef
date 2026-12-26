import { Link } from "react-router-dom";
import live480 from "../../assets/photos/liveIntro-480.webp";
import live960 from "../../assets/photos/liveIntro-960.webp";
import office from "../../assets/photos/office_sushi-1080.webp";
import workshop from "../../assets/masterclassIntro.avif";
import wedding720 from "../../assets/hero/live-mobile-720.webp";
import wedding1086 from "../../assets/hero/live-mobile-1086.webp";
import omakase480 from "../../assets/photos/omakaseIntro-480.webp";
import omakase960 from "../../assets/photos/omakaseIntro-960.webp";
import { PAGES, SERVICE_PAGE_IDS, type ServicePageId } from "../../data/pages";
import { Motion } from "../Motion/Motion";
import { IntroTranslations } from "../Translations/IntroTranslations";
import { useLanguage } from "../Translations/useLanguage";

const IMAGES: Record<ServicePageId, { src: string; srcSet?: string }> = {
  catering: { src: live960, srcSet: `${live480} 480w, ${live960} 960w` },
  corporate: { src: office },
  workshops: { src: workshop },
  wedding: { src: wedding1086, srcSet: `${wedding720} 720w, ${wedding1086} 1086w` },
  omakase: { src: omakase960, srcSet: `${omakase480} 480w, ${omakase960} 960w` },
};

/** Dwie główne usługi dostają szerokie karty, pozostałe trzy węższe. */
const isWide = (id: ServicePageId) => id === "catering" || id === "corporate";

export const Intro = () => {
  const { lang } = useLanguage();
  const t = IntroTranslations[lang];

  return (
    <section className="px-6 pb-24 mx-auto md:px-12 max-w-7xl pt-28">
      <div className="max-w-3xl mb-16">
        <Motion>
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-light leading-[1.15] text-heading mb-6 tracking-tight">
            {t.heading1}
            <br />
            <span className="text-4xl md:text-5xl lg:text-6xl">
              {t.heading2} <span className="text-accent">{t.heading2Accent}</span> {t.heading3}
            </span>
          </h2>
        </Motion>
        <Motion>
          <p className="max-w-lg text-base leading-relaxed text-muted">{t.description}</p>
        </Motion>
      </div>

      <div className="mb-16 divider" />

      <div className="grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-6">
        {SERVICE_PAGE_IDS.map((id) => (
          <Link
            key={id}
            to={PAGES[id][lang].path}
            className={`block group ${isWide(id) ? "md:col-span-3" : "md:col-span-2"}`}
          >
            <div className={`overflow-hidden rounded-lg mb-6 aspect-[4/3] ${isWide(id) ? "" : "md:aspect-[4/5]"}`}>
              <img
                {...IMAGES[id]}
                sizes={isWide(id) ? "(min-width: 768px) 600px, 100vw" : "(min-width: 768px) 400px, 100vw"}
                alt={PAGES[id][lang].h1}
                loading="lazy"
                decoding="async"
                className="object-cover w-full h-full transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
            <Motion>
              <h3 className="mb-3 text-3xl font-light tracking-tight text-heading">
                {PAGES[id][lang].label}
              </h3>
            </Motion>
            <p className="mb-5 text-base leading-relaxed text-body">{t.cards[id]}</p>
            <span className="underline text-heading underline-offset-4 decoration-zinc-400 dark:decoration-zinc-600 group-hover:decoration-zinc-900 dark:group-hover:decoration-zinc-100">
              {t.cta}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
};
