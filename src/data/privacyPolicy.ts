/**
 * Treść polityki prywatności. Opisuje to, co strona faktycznie robi: formularz (api/send-email.js,
 * Resend), hosting (Vercel), Google Fonts i zapamiętany motyw. Po dodaniu np. Google Analytics,
 * reklam lub newslettera trzeba ją uzupełnić.
 */
import type { Lang } from "../components/Translations/FormTranslations";
import type { ServiceSection } from "./servicePages";

interface PrivacyPolicy {
  updated: string;
  sections: ServiceSection[];
}

export const PRIVACY_POLICY: Record<Lang, PrivacyPolicy> = {
  pl: {
    updated: "Obowiązuje od 26 grudnia 2026 r.",
    sections: [
      {
        title: "Administrator danych",
        text: "Administratorem danych osobowych jest firma EVENT CHEF OLEKSANDR PALYUKH, ul. Mazowiecka 13/12, 05-220 Zielonka, NIP 1132906399. W sprawach dotyczących danych osobowych napisz na kontakt@eventchef.pl lub zadzwoń: +48 519 776 124.",
      },
      {
        title: "Jakie dane zbieramy",
        text: "Przetwarzamy tylko dane, które podasz w formularzu, mailu lub rozmowie:",
        items: [
          "imię i adres e-mail",
          "nazwę firmy, jeśli ją reprezentujesz",
          "informacje o wydarzeniu: rodzaj, datę, miejsce i liczbę gości",
          "treść wiadomości",
        ],
      },
      {
        title: "Informacje o alergiach",
        text: "Jeśli przekazujesz nam informacje o alergiach lub zdrowiu gości, wykorzystujemy je wyłącznie do przygotowania bezpiecznego menu i na podstawie wyraźnej zgody. Prosimy, aby w miarę możliwości nie podawać nazwisk gości.",
      },
      {
        title: "Po co i na jakiej podstawie",
        items: [
          "Odpowiedź na zapytanie i przygotowanie oferty: Twoja zgoda oraz działania przed zawarciem umowy (art. 6 ust. 1 lit. a i b RODO)",
          "Realizacja zamówionego wydarzenia: wykonanie umowy (art. 6 ust. 1 lit. b RODO)",
          "Rozliczenia i podatki: obowiązek prawny (art. 6 ust. 1 lit. c RODO)",
          "Bezpieczeństwo strony i ewentualne roszczenia: nasz prawnie uzasadniony interes (art. 6 ust. 1 lit. f RODO)",
        ],
      },
      {
        title: "Komu przekazujemy dane",
        text: "Danych nie sprzedajemy. Korzystamy z dostawców, którzy pomagają nam prowadzić stronę i odpowiadać na wiadomości:",
        items: [
          "Vercel: hosting strony",
          "Resend: wysyłka wiadomości z formularza",
          "dostawca poczty e-mail",
          "biuro rachunkowe i organy publiczne, gdy wymagają tego przepisy",
        ],
      },
      {
        title: "Przekazywanie danych poza EOG",
        text: "Część dostawców ma siedzibę w Stanach Zjednoczonych. Dane mogą być tam przekazywane z zastosowaniem zabezpieczeń przewidzianych w RODO, na przykład standardowych klauzul umownych.",
      },
      {
        title: "Jak długo przechowujemy dane",
        items: [
          "Zapytania, które nie zakończyły się zamówieniem: do 12 miesięcy od ostatniego kontaktu",
          "Dane związane z umową i rozliczeniami: przez okres wymagany przepisami podatkowymi i do przedawnienia roszczeń",
          "Dane przetwarzane na podstawie zgody: do jej wycofania, chyba że mamy inną podstawę",
        ],
      },
      {
        title: "Twoje prawa",
        text: "Możesz w każdej chwili:",
        items: [
          "uzyskać dostęp do swoich danych i ich kopię",
          "poprawić dane, usunąć je lub ograniczyć ich przetwarzanie",
          "przenieść dane lub wnieść sprzeciw wobec przetwarzania",
          "wycofać zgodę, co nie wpływa na wcześniejsze przetwarzanie",
          "złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych",
        ],
      },
      {
        title: "Czy musisz podać dane",
        text: "Podanie danych jest dobrowolne, ale bez nich nie odpowiemy na zapytanie. Nie podejmujemy decyzji w sposób zautomatyzowany i nie stosujemy profilowania.",
      },
      {
        title: "Pliki cookie i podobne technologie",
        text: "Strona nie używa cookies reklamowych ani analitycznych. W przeglądarce zapisujemy tylko wybrany motyw, jasny lub ciemny. Czcionki pobierane są z serwerów Google (Google Fonts), dlatego Google otrzymuje adres IP Twojego urządzenia. Hosting może zapisywać techniczne dane o połączeniu, takie jak adres IP i godzina wizyty.",
      },
      {
        title: "Zmiany",
        text: "Jeśli zmienimy sposób przetwarzania danych, zaktualizujemy tę stronę i datę na jej początku.",
      },
    ],
  },
  en: {
    updated: "Effective from 26 December 2026",
    sections: [
      {
        title: "Data controller",
        text: "The controller of your personal data is EVENT CHEF OLEKSANDR PALYUKH, ul. Mazowiecka 13/12, 05-220 Zielonka, Poland, tax ID (NIP) 1132906399. For anything concerning personal data, write to kontakt@eventchef.pl or call +48 519 776 124.",
      },
      {
        title: "What data we collect",
        text: "We only process the data you give us in the form, by e-mail or by phone:",
        items: [
          "your name and e-mail address",
          "your company name, if you represent one",
          "event details: type, date, location and number of guests",
          "the content of your message",
        ],
      },
      {
        title: "Allergy information",
        text: "If you share information about guests' allergies or health, we use it only to prepare a safe menu and on the basis of explicit consent. Where possible, please don't include guests' names.",
      },
      {
        title: "Purposes and legal bases",
        items: [
          "Answering your enquiry and preparing an offer: your consent and steps prior to a contract (Art. 6(1)(a) and (b) GDPR)",
          "Delivering the event you order: performance of a contract (Art. 6(1)(b) GDPR)",
          "Billing and taxes: a legal obligation (Art. 6(1)(c) GDPR)",
          "Website security and possible claims: our legitimate interest (Art. 6(1)(f) GDPR)",
        ],
      },
      {
        title: "Who receives the data",
        text: "We don't sell data. We use providers who help us run the website and answer messages:",
        items: [
          "Vercel: website hosting",
          "Resend: sending messages from the form",
          "our e-mail provider",
          "our accountants and public authorities, where the law requires it",
        ],
      },
      {
        title: "Transfers outside the EEA",
        text: "Some providers are based in the United States. Data may be transferred there with the safeguards provided for in the GDPR, such as standard contractual clauses.",
      },
      {
        title: "How long we keep data",
        items: [
          "Enquiries that don't lead to an order: up to 12 months from the last contact",
          "Contract and billing data: for the period required by tax law and until claims expire",
          "Data processed on the basis of consent: until you withdraw it, unless we have another legal basis",
        ],
      },
      {
        title: "Your rights",
        text: "At any time you can:",
        items: [
          "access your data and obtain a copy",
          "correct or delete your data, or restrict its processing",
          "transfer your data or object to its processing",
          "withdraw your consent, which doesn't affect earlier processing",
          "lodge a complaint with the President of the Personal Data Protection Office (UODO) in Poland",
        ],
      },
      {
        title: "Do you have to provide data",
        text: "Providing data is voluntary, but without it we can't answer your enquiry. We don't make automated decisions or use profiling.",
      },
      {
        title: "Cookies and similar technologies",
        text: "This website doesn't use advertising or analytics cookies. We only store your chosen theme, light or dark, in your browser. Fonts are loaded from Google servers (Google Fonts), so Google receives your device's IP address. Our hosting may record technical connection data such as IP address and time of visit.",
      },
      {
        title: "Changes",
        text: "If we change how we process data, we'll update this page and the date at the top.",
      },
    ],
  },
};
