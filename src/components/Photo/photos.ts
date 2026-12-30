/** Zdjęcia robi scripts/zdjecia.mjs z folderu zdjecia/ — tam je podmieniaj (instrukcja w zdjecia/README.md). */
const files = import.meta.glob<string>("../../assets/photos/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
});

/** Zwraca undefined, gdy zdjęcia jeszcze nie ma. */
export const photoSource = (name: string) => {
  const variants = Object.entries(files)
    .flatMap(([file, url]) => {
      const match = file.match(/\/([^/]+)-(\d+)\.webp$/);
      return match?.[1] === name ? [{ url, width: Number(match[2]) }] : [];
    })
    .sort((a, b) => a.width - b.width);
  if (!variants.length) return undefined;

  return {
    src: variants[variants.length - 1].url,
    srcSet: variants.map((v) => `${v.url} ${v.width}w`).join(", "),
  };
};

const [ratios] = Object.values(
  import.meta.glob<Record<string, number>>("../../assets/photos/proporcje.json", { eager: true, import: "default" }),
);

/** Szerokość podzielona przez wysokość, np. 1.3333 dla zdjęcia 4:3. */
export const photoRatio = (name: string) => ratios?.[name] ?? 4 / 3;
