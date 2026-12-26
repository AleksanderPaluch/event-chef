import { Link } from "react-router-dom";
import { OFFER_PAGE_IDS, PAGES, SERVICE_PAGE_IDS } from "../../data/pages";
import { useLanguage } from "../Translations/useLanguage";
import { FiInstagram, FiFacebook, FiMail, FiPhone } from "react-icons/fi";

const LINKS = {
  pl: [...OFFER_PAGE_IDS, ...SERVICE_PAGE_IDS],
  en: OFFER_PAGE_IDS,
};

export const Footer = () => {
  const { lang } = useLanguage();

  return (
    <footer className="w-full border-t border-subtle">
      <nav className="flex flex-wrap px-6 pt-12 mx-auto gap-x-8 gap-y-3 max-w-7xl">
        {LINKS[lang].map((id) => {
          const page = PAGES[id][lang];
          return (
            page && (
              <Link
                key={id}
                to={page.path}
                className="text-sm transition-colors duration-200 text-muted hover:text-heading"
              >
                {page.label}
              </Link>
            )
          );
        })}
      </nav>
      <div className="flex flex-col items-start justify-between gap-10 px-6 py-12 mx-auto max-w-7xl md:flex-row md:items-center">

        {/* Brand */}
        <p className="text-sm font-light tracking-[0.2em] uppercase text-muted">
          Event Chef
        </p>

        {/* Contact */}
        <div className="flex flex-col gap-3">
          <a href="tel:+48519776124" className="flex items-center gap-3 group">
            <FiPhone className="flex-shrink-0 text-sm text-accent" />
            <span className="text-sm transition-colors duration-200 text-muted group-hover:text-heading">
              +48 519 776 124
            </span>
          </a>
          <a href="mailto:kontakt@eventchef.pl" className="flex items-center gap-3 group">
            <FiMail className="flex-shrink-0 text-sm text-accent" />
            <span className="text-sm transition-colors duration-200 text-muted group-hover:text-heading">
              kontakt@eventchef.pl
            </span>
          </a>
        </div>

        {/* Socials */}
        <div className="flex flex-col gap-3">
          <a 
            href="https://www.instagram.com/eventchef.pl/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 group"
          >
            <FiInstagram className="text-sm text-accent" />
            <span className="text-sm transition-colors duration-200 text-muted group-hover:text-heading">
              Instagram
            </span>
          </a>
          <a 
            href="https://www.facebook.com/profile.php?id=61590571448009"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 group"
          >
            <FiFacebook className="text-sm text-accent" />
            <span className="text-sm transition-colors duration-200 text-muted group-hover:text-heading">
              Facebook
            </span>
          </a>
        </div>

        {/* Legal */}
        <p className="text-xs text-ghost">
          © {new Date().getFullYear()} Event Chef
        </p>

      </div>
    </footer>
  );
};