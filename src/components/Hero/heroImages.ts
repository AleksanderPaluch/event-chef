/**
 * Zdjęcia główne: src/assets/hero/<nazwa>-<szerokość>.webp
 * Nowe zdjęcie wystarczy wrzucić do tego katalogu w 2–3 szerokościach.
 */
const files = import.meta.glob<string>("../../assets/hero/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
});

export const heroSource = (name: string) => {
  const variants = Object.entries(files)
    .map(([file, url]) => ({ match: file.match(/\/([^/]+)-(\d+)\.webp$/), url }))
    .filter(({ match }) => match?.[1] === name)
    .map(({ match, url }) => ({ width: Number(match![2]), url }))
    .sort((a, b) => a.width - b.width);

  return {
    src: variants[variants.length - 1]?.url,
    srcSet: variants.map((v) => `${v.url} ${v.width}w`).join(", "),
  };
};
