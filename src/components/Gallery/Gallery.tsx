import { Motion } from "../Motion/Motion";
import { useLanguage } from "../Translations/useLanguage";

/**
 * Zdjęcia: src/assets/gallery/<nazwa>-<szerokość>.webp, w dwóch szerokościach.
 * Podmiana zdjęcia pod tą samą nazwą nie wymaga zmian w kodzie.
 */
const files = import.meta.glob<string>("../../assets/gallery/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
});

const source = (name: string) => {
  const variants = Object.entries(files)
    .flatMap(([file, url]) => {
      const match = file.match(/\/([^/]+)-(\d+)\.webp$/);
      return match?.[1] === name ? [{ url, width: Number(match[2]) }] : [];
    })
    .sort((a, b) => a.width - b.width);
  return {
    src: variants[variants.length - 1]?.url,
    srcSet: variants.map((v) => `${v.url} ${v.width}w`).join(", "),
  };
};

const PHOTOS = [
  {
    name: "chef",
    className: "lg:row-span-2",
    pl: "Szef kuchni układa sushi na desce",
    en: "Chef arranging sushi on a board",
  },
  {
    name: "dinner",
    className: "col-span-2 order-first lg:order-none",
    pl: "Stół z sushi i szef kuchni w domu klienta",
    en: "Sushi table and chef in a private home",
  },
  {
    name: "party",
    className: "lg:row-span-2",
    pl: "Deska kolorowych rolek na przyjęciu",
    en: "Board of colourful rolls at a party",
  },
  { name: "platter", className: "", pl: "Nigiri z łososiem i tuńczykiem", en: "Salmon and tuna nigiri" },
  { name: "rolls", className: "", pl: "Rolki sushi z różnymi dodatkami", en: "Sushi rolls with assorted toppings" },
];

const TEXT = {
  pl: { eyebrow: "Galeria", heading: "Tak to wygląda na miejscu" },
  en: { eyebrow: "Gallery", heading: "What it looks like on site" },
};

export const Gallery = () => {
  const { lang } = useLanguage();
  const t = TEXT[lang];

  return (
    <section className="px-6 py-24 mx-auto md:px-12 max-w-7xl">
      <Motion>
        <p className="text-sm font-semibold tracking-[0.2em] uppercase text-accent mb-4">
          {t.eyebrow}
        </p>
        <h2 className="mb-12 text-4xl font-light tracking-tight text-heading">{t.heading}</h2>
      </Motion>

      <div className="grid grid-cols-2 gap-3 auto-rows-[220px] md:auto-rows-[320px] lg:grid-cols-4 lg:gap-4">
        {PHOTOS.map((photo) => (
          <div key={photo.name} className={`overflow-hidden rounded-lg group ${photo.className}`}>
            <img
              {...source(photo.name)}
              sizes={photo.name === "dinner" ? "(min-width: 1024px) 600px, 100vw" : "(min-width: 1024px) 300px, 50vw"}
              alt={photo[lang]}
              loading="lazy"
              decoding="async"
              className="object-cover w-full h-full transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>
        ))}
      </div>
    </section>
  );
};
