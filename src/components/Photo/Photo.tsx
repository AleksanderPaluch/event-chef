import { photoSource } from "./photos";

interface PhotoProps {
  name: string;
  alt: string;
  sizes: string;
  className?: string;
}

/** Zdjęcie wypełniające swój kontener; szare tło, dopóki pliku nie ma. */
export const Photo = ({ name, alt, sizes, className = "" }: PhotoProps) => {
  const source = photoSource(name);
  if (!source) return <div className={`w-full h-full bg-zinc-300 dark:bg-zinc-800 ${className}`} />;

  return (
    <img
      {...source}
      sizes={sizes}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={`object-cover w-full h-full ${className}`}
    />
  );
};
