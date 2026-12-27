import { Footer } from "../components/Footer/Footer";
import { useLanguage } from "../components/Translations/useLanguage";
import { PAGES } from "../data/pages";
import { PRIVACY_POLICY } from "../data/privacyPolicy";

export default function PrivacyPage() {
  const { lang } = useLanguage();
  const policy = PRIVACY_POLICY[lang];

  return (
    <>
      <main className="max-w-3xl px-6 pt-32 pb-24 mx-auto md:px-12 lg:pt-40">
        <h1 className="text-4xl font-light tracking-tight md:text-5xl text-heading">
          {PAGES.privacy[lang].h1}
        </h1>
        <p className="mt-4 text-sm text-muted">{policy.updated}</p>

        {policy.sections.map((section) => (
          <section key={section.title} className="mt-12">
            <h2 className="mb-4 text-2xl font-light tracking-tight text-heading">{section.title}</h2>
            {section.text && <p className="text-base leading-relaxed text-body">{section.text}</p>}
            {section.items && (
              <ul className="pl-5 mt-4 space-y-2 list-disc text-body marker:text-amber-500">
                {section.items.map((item) => (
                  <li key={item} className="leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </main>
      <Footer />
    </>
  );
}
