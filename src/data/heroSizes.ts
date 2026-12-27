/** Wspólne dla Hero i preloadu w HTML — muszą być identyczne, inaczej zdjęcie pobierze się dwa razy. */

/** Od tej szerokości (tablet i komputer) pokazuje się zdjęcie poziome, poniżej (telefon) wersja -mobile. */
export const DESKTOP_QUERY = "(min-width: 768px)";
/** Zdjęcie ma proporcje 6:5 i wypełnia całą wysokość ekranu. */
export const DESKTOP_SIZES = "120vh";
/** Na telefonie zdjęcie wypełnia całą wysokość ekranu, więc poziome kadry są szersze niż ekran. */
export const mobileSizes = (portrait: boolean) => (portrait ? "max(100vw, 60vh)" : "max(100vw, 178vh)");
