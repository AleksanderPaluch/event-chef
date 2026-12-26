/** Treść podstron usługowych. Ceny są w pricing.ts, tytuły i opisy dla wyszukiwarek w pages.ts. */
import type { Lang } from "../components/Translations/FormTranslations";
import type { PageId, ServicePageId } from "./pages";
import { minPrice, type OfferId } from "./pricing";

export interface FAQItem {
  title: string;
  answer: string;
}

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

const TRAVEL = {
  pl: "Na terenie Warszawy dojazd jest darmowy. Poza Warszawą doliczamy 2 zł za kilometr i dojeżdżamy do każdego miejsca w Polsce.",
  en: "Travel within Warsaw is free. Outside Warsaw we charge 2 PLN per kilometre and we travel anywhere in Poland.",
};

const SAMPLE_MENU = {
  pl: ["Futomaki Philadelphia, 6 szt.", "Uramaki z krewetkami, 8 szt.", "Hosomaki Spicy Tuna, 6 szt."],
  en: ["Futomaki Philadelphia, 6 pcs", "Uramaki with prawns, 8 pcs", "Hosomaki Spicy Tuna, 6 pcs"],
};

export const SERVICE_PAGES: Record<ServicePageId, Record<Lang, ServicePageContent>> = {
  catering: {
    pl: {
      eyebrow: "Catering sushi",
      heading: ["Sushi", "na żywo", "w\u00a0Warszawie"],
      heroAlt: "Szef kuchni przy stanowisku cateringowym i rzędy świeżych rolek sushi",
      sections: [
        {
          title: "Czym różni się od sushi z dostawą",
          text: "Sushi najlepiej smakuje zaraz po przygotowaniu. Dlatego nie przywozimy gotowych zestawów, tylko robimy je na miejscu: w domu, w ogrodzie albo w wynajętej sali.",
          items: [
            "Rolki powstają na oczach gości i od razu trafiają na stół",
            "Nie potrzebujemy dostępu do wody ani prądu",
            "Przywozimy stanowisko, produkty i narzędzia",
          ],
        },
        {
          title: "Na jakie okazje",
          items: ["Urodziny", "Domówki i przyjęcia w ogrodzie", "Wieczory panieńskie", "Rocznice i spotkania rodzinne"],
        },
        {
          title: "Przebieg",
          items: [
            "2 godziny: montaż stanowiska",
            "2–4 godziny: sushi na żywo, goście podchodzą, kiedy chcą",
            "1 godzina: demontaż stanowiska",
          ],
        },
        {
          title: "Przykładowe menu dla 1 osoby",
          text: "Każde menu układamy indywidualnie do wydarzenia.",
          items: SAMPLE_MENU.pl,
        },
        {
          title: "Jak zamówić",
          items: [
            "Napisz, kiedy i gdzie odbywa się wydarzenie, ile będzie osób i z jakiej okazji",
            "W ciągu 24 godzin odeślemy propozycję z wyceną",
            "Wspólnie ustalimy menu",
          ],
        },
      ],
      prices: ["live"],
      faq: [
        {
          title: "Ile kosztuje catering sushi w Warszawie?",
          answer: `Od ${minPrice("live")} zł za osobę przy grupach od 50 osób. Im mniejsza grupa, tym wyższa stawka za osobę — pełny cennik jest wyżej na tej stronie.`,
        },
        { title: "Czy dojazd jest płatny?", answer: TRAVEL.pl },
        {
          title: "Dla ilu osób można zamówić catering?",
          answer: "Cennik obejmuje grupy od 8 osób. Przy mniejszej liczbie gości napisz do nas, a przygotujemy osobną wycenę.",
        },
        { title: "Co muszę przygotować?", answer: "Podstawową przestrzeń na stanowisko. Resztę przywozimy ze sobą." },
        {
          title: "Czy sushi przygotowywane jest na bieżąco?",
          answer: "Tak. Wszystkie porcje powstają na oczach gości i są serwowane od razu.",
        },
      ],
      related: [
        { page: "corporate", text: "Organizujesz event firmowy? Zobacz sushi dla firm" },
        { page: "wedding", text: "Sushi na wesele" },
        { page: "omakase", text: "Kolacja omakase dla mniejszej grupy" },
      ],
    },
    en: {
      eyebrow: "Sushi catering",
      heading: ["Sushi", "live cooking", "in\u00a0Warsaw"],
      heroAlt: "Chef at a catering station with rows of fresh sushi rolls",
      sections: [
        {
          title: "How it differs from delivery",
          text: "Sushi tastes best right after it is made. So instead of bringing ready-made sets, we prepare it on site: at your home, in the garden or at a rented venue.",
          items: [
            "Rolls are made in front of your guests and go straight to the table",
            "We don't need access to water or electricity",
            "We bring the station, ingredients and tools",
          ],
        },
        {
          title: "Occasions",
          items: ["Birthdays", "House and garden parties", "Bachelorette parties", "Anniversaries and family gatherings"],
        },
        {
          title: "How it goes",
          items: [
            "2 hours: setting up the station",
            "2–4 hours: live sushi, guests come up whenever they like",
            "1 hour: taking the station down",
          ],
        },
        {
          title: "Sample menu per person",
          text: "Every menu is put together individually for the event.",
          items: SAMPLE_MENU.en,
        },
        {
          title: "How to order",
          items: [
            "Tell us the date, place, number of guests and the occasion",
            "Within 24 hours we send you a proposal with a quote",
            "We agree on the menu together",
          ],
        },
      ],
      prices: ["live"],
      faq: [
        {
          title: "How much does sushi catering in Warsaw cost?",
          answer: `From ${minPrice("live")} PLN per person for groups of 50 or more. The smaller the group, the higher the price per person — see the full price list above.`,
        },
        { title: "Do you charge for travel?", answer: TRAVEL.en },
        {
          title: "What is the minimum number of guests?",
          answer: "Our price list starts at 8 people. For a smaller group, write to us and we'll prepare a separate quote.",
        },
        { title: "What do I need to prepare?", answer: "Basic space for the station. We bring everything else." },
        {
          title: "Is the sushi made on the spot?",
          answer: "Yes. Every portion is made in front of the guests and served immediately.",
        },
      ],
      related: [
        { page: "corporate", text: "Planning a corporate event? See sushi for companies" },
        { page: "wedding", text: "Wedding sushi" },
        { page: "omakase", text: "An omakase dinner for a smaller group" },
      ],
    },
  },

  corporate: {
    pl: {
      eyebrow: "Eventy firmowe",
      heading: ["Sushi", "dla firm", ""],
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
            "2 godziny na montaż stanowiska",
            "2–4 godziny serwowania sushi",
            "1 godzina na demontaż",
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
        { title: "Czy obsługujecie wydarzenia poza Warszawą?", answer: TRAVEL.pl },
        {
          title: "Co wybrać na integrację zespołu?",
          answer: "Jeśli zespół ma coś zrobić razem, lepsze będą warsztaty sushi. Stanowisko na żywo sprawdza się wtedy, gdy goście mają swobodnie rozmawiać i jeść.",
        },
      ],
      related: [
        { page: "workshops", text: "Warsztaty sushi na integrację zespołu" },
        { page: "omakase", text: "Omakase na kolację biznesową" },
        { page: "catering", text: "Sushi na żywo na przyjęcie prywatne" },
      ],
    },
    en: {
      eyebrow: "Corporate events",
      heading: ["Sushi", "for companies", ""],
      heroAlt: "Chefs preparing sushi at a corporate event",
      sections: [
        {
          title: "What events it suits",
          items: [
            "Conferences and trade fairs: a station that draws people to your space",
            "Product launches: a menu matched to the character of the event",
            "Christmas parties: sushi alongside the festive table or as the main attraction",
            "VIP meetings and business dinners: an intimate omakase with the chef",
          ],
        },
        {
          title: "What it means for the organiser",
          text: "We arrive, set up and run the station from start to finish.",
          items: [
            "2 hours to set up the station",
            "2–4 hours of serving sushi",
            "1 hour to take it down",
            "We don't connect to water or power, so the station can stand anywhere",
            "Service in Polish and English",
          ],
        },
        {
          title: "What to include in your enquiry",
          text: "With these details we'll prepare a concrete proposal within 24 hours.",
          items: ["Date and hours of the event", "Address and type of venue", "Approximate number of guests", "Character of the event"],
        },
      ],
      prices: ["live"],
      faq: [
        {
          title: "How much does sushi for a corporate event cost?",
          answer: `From ${minPrice("live")} PLN per person for groups of 50 or more. The final price depends on the number of guests, the option you choose and the location.`,
        },
        {
          title: "Can the station stand in an office or at a trade fair?",
          answer: "Yes. We don't need water or electricity, just space for the station.",
        },
        { title: "Do you cover events outside Warsaw?", answer: TRAVEL.en },
        {
          title: "What should we choose for team building?",
          answer: "If the team should make something together, go for the sushi workshop. A live station works best when guests are meant to talk and eat freely.",
        },
      ],
      related: [
        { page: "workshops", text: "A sushi workshop for team building" },
        { page: "omakase", text: "Omakase for a business dinner" },
        { page: "catering", text: "Sushi live cooking for a private party" },
      ],
    },
  },

  workshops: {
    pl: {
      eyebrow: "Sushi masterclass",
      heading: ["Warsztaty", "sushi", "w\u00a0Warszawie"],
      heroAlt: "Uczestnik warsztatów zwija rolkę sushi na bambusowej macie",
      sections: [
        {
          title: "Jak przebiegają warsztaty",
          items: [
            "Około godziny: przygotowujemy stanowiska, zanim zaczniecie",
            "2–3 godziny: nauka krok po kroku, od ryżu na nori po krojenie rolek",
            "1 godzina: wspólna degustacja tego, co powstało",
          ],
        },
        {
          title: "Dla firm",
          text: "Integracja, w której każdy ma co robić. Nikt nie musi umieć gotować, a efekt widać i można go zjeść.",
          items: ["Integracje zespołowe", "Eventy firmowe", "Szkolenia kulinarne", "Spotkania biznesowe"],
        },
        {
          title: "Dla grup prywatnych",
          items: ["Urodziny", "Spotkania z przyjaciółmi", "Wieczory tematyczne", "Prezent kulinarny"],
        },
        {
          title: "Co zapewniamy",
          text: "Przyjeżdżamy do biura, domu, wynajętej sali albo miejsca wyjazdu integracyjnego.",
          items: [
            "Osobne stanowisko dla każdego uczestnika",
            "Wszystkie produkty i narzędzia",
            "Prowadzenie przez doświadczonego sushi mastera",
          ],
        },
      ],
      prices: ["masterclass"],
      faq: [
        {
          title: "Ile kosztują warsztaty sushi?",
          answer: `Od ${minPrice("masterclass")} zł za osobę przy grupach od 30 osób. W cenie są produkty, narzędzia, prowadzenie i degustacja.`,
        },
        {
          title: "Czy trzeba mieć doświadczenie?",
          answer: "Nie. Zaczynamy od podstaw, a osoby, które już robiły sushi, mogą uporządkować technikę.",
        },
        {
          title: "Ile czasu zarezerwować?",
          answer: "Warsztaty trwają zwykle 2–3 godziny, a degustacja około godziny. Dodatkowo potrzebujemy mniej więcej godziny na przygotowanie stanowisk przed startem.",
        },
        {
          title: "Od ilu osób można zorganizować warsztaty?",
          answer: "Cennik zaczyna się od grup 8-osobowych. Przy mniejszej liczbie uczestników napisz do nas po indywidualną wycenę.",
        },
        { title: "Czy dojeżdżacie poza Warszawę?", answer: TRAVEL.pl },
      ],
      related: [
        { page: "corporate", text: "Sushi dla firm: stanowisko na żywo" },
        { page: "catering", text: "Sushi na żywo: catering w Warszawie" },
        { page: "omakase", text: "Kolacja omakase z szefem kuchni" },
      ],
    },
    en: {
      eyebrow: "Sushi masterclass",
      heading: ["Sushi", "workshop", "in\u00a0Warsaw"],
      heroAlt: "Workshop participant rolling sushi on a bamboo mat",
      sections: [
        {
          title: "How the workshop goes",
          items: [
            "About an hour: we prepare the stations before you start",
            "2–3 hours: step-by-step training, from rice on nori to slicing the rolls",
            "1 hour: tasting what you made, together",
          ],
        },
        {
          title: "For companies",
          text: "Team building where everyone has something to do. Nobody needs to know how to cook, and you can eat the result.",
          items: ["Team building", "Corporate events", "Culinary training", "Business meetings"],
        },
        {
          title: "For private groups",
          items: ["Birthdays", "Gatherings with friends", "Themed evenings", "A culinary gift"],
        },
        {
          title: "What we provide",
          text: "We come to your office, home, rented venue or team retreat.",
          items: [
            "An individual station for each participant",
            "All ingredients and tools",
            "Guidance from an experienced sushi master",
          ],
        },
      ],
      prices: ["masterclass"],
      faq: [
        {
          title: "How much does a sushi workshop cost?",
          answer: `From ${minPrice("masterclass")} PLN per person for groups of 30 or more. The price covers ingredients, tools, instruction and tasting.`,
        },
        {
          title: "Do we need any experience?",
          answer: "No. We start from the basics, and those who have made sushi before can refine their technique.",
        },
        {
          title: "How much time should we set aside?",
          answer: "The workshop usually takes 2–3 hours and the tasting about an hour. We also need roughly an hour to prepare the stations beforehand.",
        },
        {
          title: "What is the minimum group size?",
          answer: "Our price list starts at 8 people. For a smaller group, write to us for an individual quote.",
        },
        { title: "Do you travel outside Warsaw?", answer: TRAVEL.en },
      ],
      related: [
        { page: "corporate", text: "Sushi for companies: a live station" },
        { page: "catering", text: "Sushi live cooking: catering in Warsaw" },
        { page: "omakase", text: "Omakase dinner with the chef" },
      ],
    },
  },

  wedding: {
    pl: {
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
          answer: `Od ${minPrice("wedding")} zł za wydarzenie. Cena zależy od liczby gości, wybranego wariantu i miejsca, dlatego każde wesele wyceniamy indywidualnie.`,
        },
        {
          title: "Ile trwa serwowanie sushi?",
          answer: "Stanowisko live działa zwykle 2–4 godziny. Wcześniej potrzebujemy 2 godzin na montaż, a po zakończeniu godziny na demontaż.",
        },
        { title: "Czy dojeżdżacie poza Warszawę?", answer: TRAVEL.pl },
        {
          title: "Czy uwzględniacie alergie gości?",
          answer: "Tak. Zbieramy te informacje przed weselem i dopasowujemy menu.",
        },
      ],
      related: [
        { page: "catering", text: "Sushi na żywo, np. na wieczór panieński" },
        { page: "omakase", text: "Kolacja omakase, np. na zaręczyny" },
        { page: "workshops", text: "Warsztaty sushi dla grup" },
      ],
    },
    en: {
      eyebrow: "Weddings",
      heading: ["Sushi for your", "wedding", ""],
      heroAlt: "Chef at a sushi station in an elegant venue",
      sections: [
        {
          title: "Two ways to serve it",
          items: [
            "Live station: the chef prepares sushi in front of your guests",
            "Buffet: ready sushi on the table, for guests to take whenever they like",
          ],
        },
        {
          title: "What we provide",
          items: [
            "A special wedding menu agreed with the couple",
            "Station, ingredients and culinary service",
            "Independence from the venue's kitchen: we don't need water or power",
            "Service anywhere in Poland",
          ],
        },
        {
          title: "What to settle beforehand",
          items: [
            "Whether the venue allows outside catering",
            "A spot for the station, ideally visible to guests",
            "What time sushi should be served",
            "Guests' allergies and preferences, including a fish-free menu",
          ],
        },
      ],
      prices: ["wedding"],
      faq: [
        {
          title: "How much does wedding sushi cost?",
          answer: `From ${minPrice("wedding")} PLN per event. The price depends on the number of guests, the option you choose and the location, so we quote every wedding individually.`,
        },
        {
          title: "How long is sushi served?",
          answer: "A live station usually runs for 2–4 hours. We need 2 hours to set up beforehand and an hour to take it down afterwards.",
        },
        { title: "Do you travel outside Warsaw?", answer: TRAVEL.en },
        {
          title: "Do you take allergies into account?",
          answer: "Yes. We collect this information before the wedding and adapt the menu.",
        },
      ],
      related: [
        { page: "catering", text: "Sushi live cooking, e.g. for a bachelorette party" },
        { page: "omakase", text: "Omakase dinner, e.g. for an engagement" },
        { page: "workshops", text: "Sushi workshop for groups" },
      ],
    },
  },

  omakase: {
    pl: {
      eyebrow: "Omakase",
      heading: ["Jedyna w swoim rodzaju", "kolacja", ""],
      heroAlt: "Szef kuchni przy stole z sushi podczas prywatnej kolacji",
      sections: [
        {
          title: "Jak przebiega kolacja",
          items: [
            "1–2 godziny: przygotowanie stanowiska i produktów",
            "1,5–3 godziny: serwis na żywo, w tempie dopasowanym do gości",
            "W trakcie szef opowiada o produktach i technikach",
          ],
        },
        {
          title: "Menu",
          text: "Szef dobiera je na bieżąco z sezonowych składników najwyższej jakości.",
          items: ["Sushi i sashimi", "Owoce morza premium", "Unikalne dodatki i sosy"],
        },
        {
          title: "Na jakie okazje",
          items: ["Kolacje prywatne i rocznice", "Urodziny premium", "Kolacje biznesowe i spotkania VIP", "Zamknięte wydarzenia"],
        },
        {
          title: "Organizacja",
          items: [
            "Kolacja odbywa się u Ciebie, w dowolnej lokalizacji",
            "Pełne zaplecze po stronie szefa kuchni",
            "Indywidualny serwis dla gości",
          ],
        },
      ],
      prices: ["omakase"],
      faq: [
        {
          title: "Na czym polega omakase?",
          answer: "To indywidualne doświadczenie: menu dobierane jest na bieżąco przez szefa kuchni.",
        },
        {
          title: "Ile kosztuje kolacja omakase?",
          answer: `Od ${minPrice("omakase")} zł za osobę przy grupie 15–19 osób. Pełny cennik jest wyżej na tej stronie.`,
        },
        {
          title: "Czy można zgłosić preferencje lub alergie?",
          answer: "Tak. Przed wydarzeniem zbieramy wszystkie informacje i dopasowujemy menu.",
        },
        {
          title: "Gdzie odbywa się omakase?",
          answer: "W przestrzeni klienta. Tworzymy prywatne doświadczenie kulinarne na miejscu.",
        },
        { title: "Czy dojeżdżacie poza Warszawę?", answer: TRAVEL.pl },
      ],
      related: [
        { page: "catering", text: "Sushi na żywo dla większej grupy" },
        { page: "corporate", text: "Sushi dla firm" },
        { page: "workshops", text: "Warsztaty sushi" },
      ],
    },
    en: {
      eyebrow: "Omakase",
      heading: ["A one-of-a-kind", "dining", "experience"],
      heroAlt: "Chef at a sushi table during a private dinner",
      sections: [
        {
          title: "How the dinner goes",
          items: [
            "1–2 hours: preparing the station and ingredients",
            "1.5–3 hours: live service at a pace that suits your guests",
            "Along the way the chef talks about the ingredients and techniques",
          ],
        },
        {
          title: "Menu",
          text: "The chef composes it on the spot from top-quality seasonal ingredients.",
          items: ["Sushi and sashimi", "Premium seafood", "Unique garnishes and sauces"],
        },
        {
          title: "Occasions",
          items: ["Private dinners and anniversaries", "Premium birthdays", "Business dinners and VIP meetings", "Closed events"],
        },
        {
          title: "Organisation",
          items: [
            "The dinner takes place at your venue, wherever it is",
            "Full equipment provided by the chef",
            "Individual service for each guest",
          ],
        },
      ],
      prices: ["omakase"],
      faq: [
        {
          title: "What is omakase?",
          answer: "An individual experience: the chef composes the menu on the spot.",
        },
        {
          title: "How much does an omakase dinner cost?",
          answer: `From ${minPrice("omakase")} PLN per person for a group of 15–19. See the full price list above.`,
        },
        {
          title: "Can we mention preferences or allergies?",
          answer: "Yes. We collect all the information before the event and adapt the menu.",
        },
        {
          title: "Where does it take place?",
          answer: "At your venue. We create a private culinary experience on site.",
        },
        { title: "Do you travel outside Warsaw?", answer: TRAVEL.en },
      ],
      related: [
        { page: "catering", text: "Sushi live cooking for a larger group" },
        { page: "corporate", text: "Sushi for companies" },
        { page: "workshops", text: "Sushi workshop" },
      ],
    },
  },
};
