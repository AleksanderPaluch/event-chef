/**
 * Zamienia zdjęcia z folderu zdjecia/ na lekkie pliki .webp dla strony (src/assets/photos).
 * Uruchamia się samo przed `npm run dev` i `npm run build`. Niczego nie przycina.
 * Instrukcja: zdjecia/README.md
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const from = path.join(root, "zdjecia");
const to = path.join(root, "src/assets/photos");

const HERO = [1000, 1600, 2400];
const PHONE = [720, 1080];
const WIDE = [640, 1200];
const SMALL = [480, 960];
const FORM = [600, 1100];

/** nazwa pliku w zdjecia/ → [nazwa w kodzie, szerokości] */
const SLOTS = {
  "home": ["hero-home", HERO],
  "catering": ["hero-catering", HERO],
  "firmy": ["hero-corporate", HERO],
  "warsztaty": ["hero-workshops", HERO],
  "wesele": ["hero-wedding", HERO],
  "omakase": ["hero-omakase", HERO],
  "home-telefon": ["hero-home-mobile", PHONE],
  "catering-telefon": ["hero-catering-mobile", PHONE],
  "firmy-telefon": ["hero-corporate-mobile", PHONE],
  "warsztaty-telefon": ["hero-workshops-mobile", PHONE],
  "wesele-telefon": ["hero-wedding-mobile", PHONE],
  "omakase-telefon": ["hero-omakase-mobile", PHONE],
  "karta-catering": ["card-catering", WIDE],
  "karta-firmy": ["card-corporate", WIDE],
  "karta-warsztaty": ["card-workshops", SMALL],
  "karta-wesele": ["card-wedding", SMALL],
  "karta-omakase": ["card-omakase", SMALL],
  "galeria-1": ["gallery-1", SMALL],
  "galeria-2": ["gallery-2", WIDE],
  "galeria-3": ["gallery-3", SMALL],
  "galeria-4": ["gallery-4", SMALL],
  "galeria-5": ["gallery-5", SMALL],
  "formularz-prywatnie": ["form-individual", FORM],
  "formularz-firma": ["form-company", FORM],
};

const errors = [];
/** Proporcje zdjęć: dzięki nim duże zdjęcie zajmuje od razu tyle miejsca, ile potrzebuje. */
const ratios = {};
const found = new Map();
for (const file of fs.readdirSync(from)) {
  if (file.startsWith(".") || /\.md$/i.test(file)) continue;
  const { name, ext } = path.parse(file);
  const slot = name.toLowerCase();
  if (!/^\.(jpe?g|png|webp|avif)$/i.test(ext)) errors.push(`„${file}”: zapisz to zdjęcie jako JPG albo PNG.`);
  else if (!SLOTS[slot]) errors.push(`„${file}”: nie znam takiej nazwy. Dozwolone: ${Object.keys(SLOTS).join(", ")}.`);
  else if (found.has(slot)) errors.push(`Dwa zdjęcia na to samo miejsce: „${found.get(slot)}” i „${file}”. Usuń stare.`);
  else found.set(slot, file);
}

if (!errors.length) {
  fs.rmSync(to, { recursive: true, force: true });
  fs.mkdirSync(to, { recursive: true });
  for (const [slot, file] of found) {
    const [name, widths] = SLOTS[slot];
    try {
      const source = sharp(path.join(from, file));
      const { autoOrient } = await source.metadata();
      ratios[name] = Number((autoOrient.width / autoOrient.height).toFixed(4));
      for (const width of new Set(widths.map((w) => Math.min(w, autoOrient.width))))
        await source.clone().rotate().resize({ width }).webp({ quality: 82 }).toFile(path.join(to, `${name}-${width}.webp`));
    } catch (error) {
      errors.push(`„${file}”: nie udało się otworzyć zdjęcia (${error.message}).`);
    }
  }
}

if (!errors.length) fs.writeFileSync(path.join(to, "proporcje.json"), JSON.stringify(ratios));

if (errors.length) {
  console.error(`\n[zdjecia] Popraw folder zdjecia/:\n- ${errors.join("\n- ")}\n`);
  process.exit(1);
}
console.log(`[zdjecia] Gotowe: ${found.size} zdjęć.`);
