/** Treść podstron usługowych (tylko po polsku). Ceny są w pricing.ts, tytuły i opisy w pages.ts. */
import type { FAQItem } from "../components/Translations/FaqTranslations";
import type { PageId, ServicePageId } from "./pages";
import { minPrice, type OfferId } from "./pricing";

export interface ServiceSection {
  title: string;
  text?: string;
  items?: string[];
}

export interface ServicePageContent {
  eyebrow: string;
  /** Nagłówek na zdjęciu; środkowa część jest wyróżniona kolorem */
  heading: [string, string, string];
  heroAlt: string;
  sections: ServiceSection[];
  prices: OfferId[];
  faq: FAQItem[];
  related: { page: PageId; text: string }[];
}

const TRAVEL =
  "Na terenie Warszawy dojazd jest darmowy. Poza Warszawą doliczamy 2 zł za kilometr i dojeżdżamy do każdego miejsca w Polsce.";

export const SERVICE_PAGES: Record<ServicePageId, ServicePageContent> = {
  catering: {
    eyebrow: "Catering sushi",
    heading: ["Catering", "sushi", "w\u00a0Warszawie"],
    heroAlt: "Stoły z sushi i szef kuchni przy stanowisku cateringowym",
    sections: [
      {
        title: "Czym różni się od sushi z dostawą",
        text: "Sushi najlepiej smakuje zaraz po przygotowaniu. Dlatego nie przywozimy gotowych zestawów, tylko robimy je na miejscu: w domu, w biurze, w sali albo w plenerze.",
        items: [
          "Rolki powstają na oczach gości i od razu trafiają na stół",
          "Nie potrzebujemy dostępu do wody ani prądu",
          "Przywozimy stanowisko, produkty i narzędzia",
          "Menu układamy indywidualnie do wydarzenia",
        ],
      },
      {
        title: "Trzy sposoby na sushi",
        items: [
          "Live cooking: szef kuchni przygotowuje sushi przez 2–4 godziny, a goście podchodzą, kiedy chcą",
          "Warsztaty: goście sami zwijają sushi pod okiem sushi mastera",
          "Omakase: kameralna kolacja z menu dobieranym na bieżąco przez szefa",
        ],
      },
      {
        title: "Jak zamówić",
        items: [
          "Napisz, kiedy i gdzie odbywa się wydarzenie, ile będzie osób i z jakiej okazji",
          "W ciągu 24 godzin odeślemy propozycję z wyceną",
          "Wspólnie ustalimy menu",
          "W dniu wydarzenia przyjeżdżamy i w około godzinę przygotowujemy stanowisko",
        ],
      },
    ],
    prices: ["live"],
    faq: [
      {
        title: "Ile kosztuje catering sushi w Warszawie?",
        answer: `Live cooking kosztuje od ${minPrice("live")} zł za osobę przy grupach od 50 osób. Im mniejsza grupa, tym wyższa stawka za osobę — pełny cennik jest wyżej na tej stronie.`,
      },
      { title: "Czy dojazd jest płatny?", answer: TRAVEL },
      {
        title: "Dla ilu osób można zamówić catering?",
        answer: "Cennik obejmuje grupy od 8 osób. Przy mniejszej liczbie gości napisz do nas, a przygotujemy osobną wycenę.",
      },
      {
        title: "Co muszę przygotować?",
        answer: "Miejsce na stanowisko. Resztę przywozimy ze sobą.",
      },
    ],
    related: [
      { page: "live", text: "Zobacz, jak wygląda live cooking" },
      { page: "omakase", text: "Kolacja omakase dla mniejszej grupy" },
      { page: "corporate", text: "Sushi na event firmowy" },
      { page: "wedding", text: "Sushi na wesele" },
    ],
  },

  corporate: {
    eyebrow: "Eventy firmowe",
    heading: ["Sushi na", "event", "firmowy"],
    heroAlt: "Szefowie kuchni przygotowują sushi na wydarzeniu firmowym",
    sections: [
      {
        title: "Na jakie wydarzenia",
        items: [
          "Konferencje i targi: stanowisko, które przyciąga ludzi do Twojej przestrzeni",
          "Premiery produktów: menu dopasowane do charakteru wydarzenia",
          "Wigilie firmowe: sushi jako dodatek do świątecznego stołu albo główna atrakcja",
          "Spotkania VIP i kolacje biznesowe: kameralne omakase z szefem kuchni",
        ],
      },
      {
        title: "Co to oznacza dla organizatora",
        text: "Przyjeżdżamy, rozstawiamy się i obsługujemy stanowisko od początku do końca.",
        items: [
          "Około godziny na przygotowanie stanowiska",
          "2–4 godziny serwowania sushi",
          "Nie podłączamy się do wody ani prądu, więc stanowisko może stanąć w dowolnym miejscu",
          "Obsługa po polsku i po angielsku",
        ],
      },
      {
        title: "Co podać w zapytaniu",
        text: "Z tymi informacjami przygotujemy konkretną propozycję w ciągu 24 godzin.",
        items: ["Data i godziny wydarzenia", "Adres i rodzaj miejsca", "Przybliżona liczba uczestników", "Charakter wydarzenia"],
      },
    ],
    prices: ["live"],
    faq: [
      {
        title: "Ile kosztuje sushi na event firmowy?",
        answer: `Od ${minPrice("live")} zł za osobę przy grupach od 50 osób. Ostateczna cena zależy od liczby gości, wybranego wariantu i miejsca.`,
      },
      {
        title: "Czy stanowisko może stanąć w biurze albo na targach?",
        answer: "Tak. Nie potrzebujemy wody ani prądu, wystarczy miejsce na stanowisko.",
      },
      {
        title: "Czy obsługujecie wydarzenia poza Warszawą?",
        answer: TRAVEL,
      },
      {
        title: "Co wybrać na integrację zespołu?",
        answer: "Jeśli zespół ma coś zrobić razem, lepsze będą warsztaty. Live cooking sprawdza się wtedy, gdy goście mają swobodnie rozmawiać i jeść.",
      },
    ],
    related: [
      { page: "workshops", text: "Warsztaty sushi dla firm" },
      { page: "live", text: "Zobacz, jak wygląda live cooking" },
      { page: "omakase", text: "Omakase na kolację biznesową" },
    ],
  },

  workshops: {
    eyebrow: "Warsztaty dla firm",
    heading: ["Zespół, który", "zwija", "sushi razem"],
    heroAlt: "Uczestnik warsztatów zwija rolkę sushi na bambusowej macie",
    sections: [
      {
        title: "Jak przebiegają warsztaty",
        items: [
          "Około godziny: przygotowujemy stanowiska, zanim zespół zacznie",
          "2–3 godziny: nauka krok po kroku, od ryżu na nori po krojenie rolek",
          "1 godzina: wspólna degustacja tego, co powstało",
        ],
      },
      {
        title: "Dlaczego to działa na integracji",
        text: "Nikt nie musi umieć gotować ani mieć formy sportowej. Każdy pracuje przy swoim stanowisku, a efekt widać i można go zjeść.",
        items: [
          "Osobne stanowisko dla każdego uczestnika",
          "Wszystkie produkty i narzędzia po naszej stronie",
          "Tempo dopasowane do poziomu grupy",
        ],
      },
      {
        title: "Gdzie się spotykamy",
        text: "Przyjeżdżamy do biura, wynajętej sali albo miejsca wyjazdu integracyjnego. " + TRAVEL,
      },
    ],
    prices: ["masterclass"],
    faq: [
      {
        title: "Ile kosztują warsztaty sushi dla firmy?",
        answer: `Od ${minPrice("masterclass")} zł za osobę przy grupach od 30 osób. W cenie są produkty, narzędzia, prowadzenie i degustacja.`,
      },
      {
        title: "Czy uczestnicy muszą mieć doświadczenie?",
        answer: "Nie. Zaczynamy od podstaw i prowadzimy grupę krok po kroku.",
      },
      {
        title: "Ile czasu zarezerwować?",
        answer: "Warsztaty trwają zwykle 2–3 godziny, a degustacja około godziny. Dodatkowo potrzebujemy mniej więcej godziny na przygotowanie stanowisk przed startem.",
      },
      {
        title: "Od ilu osób można zorganizować warsztaty?",
        answer: "Cennik zaczyna się od grup 8-osobowych. Przy innej liczbie uczestników napisz do nas po indywidualną wycenę.",
      },
    ],
    related: [
      { page: "masterclass", text: "Masterclass dla grup prywatnych" },
      { page: "corporate", text: "Sushi na event firmowy" },
      { page: "catering", text: "Catering sushi w Warszawie" },
    ],
  },

  wedding: {
    eyebrow: "Wesela",
    heading: ["Sushi na", "wesele", ""],
    heroAlt: "Szef kuchni przy stanowisku sushi w eleganckiej sali",
    sections: [
      {
        title: "Dwie formy do wyboru",
        items: [
          "Stanowisko live: szef kuchni przygotowuje sushi na oczach gości",
          "Bufet: gotowe sushi podane na stole, po które goście sięgają, kiedy chcą",
        ],
      },
      {
        title: "Co zapewniamy",
        items: [
          "Specjalne menu weselne ustalane z parą młodą",
          "Stanowisko, produkty i obsługę kulinarną",
          "Niezależność od kuchni sali: nie potrzebujemy wody ani prądu",
          "Realizację na terenie całej Polski",
        ],
      },
      {
        title: "Co ustalić wcześniej",
        items: [
          "Czy sala pozwala na zewnętrzny catering",
          "Miejsce na stanowisko, najlepiej widoczne dla gości",
          "Godzinę serwowania sushi",
          "Alergie i preferencje gości, także menu bez ryb",
        ],
      },
    ],
    prices: ["wedding"],
    faq: [
      {
        title: "Ile kosztuje sushi na wesele?",
        answer: `Od ${minPrice("wedding").toLocaleString("pl-PL").replace(/\s/g, " ")} zł za wydarzenie. Cena zależy od liczby gości, wybranego wariantu i miejsca, dlatego każde wesele wyceniamy indywidualnie.`,
      },
      {
        title: "Ile trwa serwowanie sushi?",
        answer: "Stanowisko live działa zwykle 2–4 godziny. Wcześniej potrzebujemy około godziny na przygotowanie.",
      },
      {
        title: "Czy dojeżdżacie poza Warszawę?",
        answer: TRAVEL,
      },
      {
        title: "Czy uwzględniacie alergie gości?",
        answer: "Tak. Zbieramy te informacje przed weselem i dopasowujemy menu.",
      },
    ],
    related: [
      { page: "live", text: "Zobacz, jak wygląda live cooking" },
      { page: "catering", text: "Catering sushi w Warszawie" },
      { page: "omakase", text: "Kolacja omakase, np. na zaręczyny" },
    ],
  },
};
