import type { PageId } from "./pages";

/** Wspólne dla Hero i preloadu w HTML — muszą być identyczne, inaczej zdjęcie pobierze się dwa razy. */

/** Od tej szerokości (tablet i komputer) pokazuje się zdjęcie poziome, poniżej (telefon) wersja -mobile. */
export const DESKTOP_QUERY = "(min-width: 768px)";
/** Strony ze zdjęciem na środku (max-w-7xl) i przejściem w czerń po bokach. Na pozostałych zdjęcie zajmuje cały ekran. */
export const FADED_HERO: PageId[] = ["home", "workshops", "omakase"];
/** Kadry na cały ekran są poziome (do 16:9), a na stronach z przejściem prawie kwadratowe (6:5). */
export const desktopSizes = (page: PageId) =>
  FADED_HERO.includes(page) ? "max(min(100vw, 1280px), 120vh)" : "max(100vw, 178vh)";
/** Na telefonie zdjęcie wypełnia całą wysokość ekranu, więc poziome kadry są szersze niż ekran. */
export const mobileSizes = (portrait: boolean) => (portrait ? "max(100vw, 60vh)" : "max(100vw, 178vh)");
