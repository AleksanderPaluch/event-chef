/** Wspólne dla Hero i preloadu w HTML — muszą być identyczne, inaczej zdjęcie pobierze się dwa razy. */
export const DESKTOP_QUERY = "(min-width: 1024px)";
export const DESKTOP_SIZES = "100vw";
/** Na telefonie zdjęcie wypełnia całą wysokość ekranu, więc poziome kadry są szersze niż ekran. */
export const mobileSizes = (portrait: boolean) => (portrait ? "max(100vw, 75vh)" : "max(100vw, 150vh)");
