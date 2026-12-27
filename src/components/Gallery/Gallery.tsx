import { Photo } from "../Photo/Photo";
import { Reveal } from "../Reveal/Reveal";
import { useLanguage } from "../Translations/useLanguage";

const PHOTOS = [
  { name: "gallery-1", className: "lg:row-span-2" },
  { name: "gallery-2", className: "col-span-2 order-first lg:order-none" },
  { name: "gallery-4", className: "lg:row-span-2" },
  { name: "gallery-3", className: "" },
  { name: "gallery-5", className: "" },
];

const TEXT = {
  pl: { eyebrow: "Galeria", heading: "Tak wyglądają nasze realizacje", alt: "Realizacja Event Chef" },
  en: { eyebrow: "Gallery", heading: "This is what our events look like", alt: "Event by Event Chef" },
};

export const Gallery = () => {
  const { lang } = useLanguage();
  const t = TEXT[lang];

  return (
    <section className="section-padding">
      <p className="text-sm font-semibold tracking-[0.2em] uppercase text-accent mb-4">
        {t.eyebrow}
      </p>
      <h2 className="mb-12 text-4xl font-light tracking-tight text-heading">{t.heading}</h2>

      <div className="grid grid-cols-2 gap-3 auto-rows-[220px] md:auto-rows-[320px] lg:auto-rows-[280px] lg:grid-cols-4 lg:gap-4">
        {PHOTOS.map((photo, i) => (
          <Reveal
            key={photo.name}
            delay={i * 0.1}
            className={`overflow-hidden rounded-lg group ${photo.className}`}
          >
            <Photo
              name={photo.name}
              alt={t.alt}
              sizes={photo.name === "gallery-2" ? "(min-width: 1024px) 520px, 100vw" : "(min-width: 1024px) 260px, 50vw"}
              className="transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </Reveal>
        ))}
      </div>
    </section>
  );
};
