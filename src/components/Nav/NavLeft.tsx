import { motion, AnimatePresence } from "framer-motion";
import { TfiLineDouble } from "react-icons/tfi";
import { FiX, FiSun, FiMoon } from "react-icons/fi";
import React from "react";
import { NavLink } from "./NavLink";
import { useLanguage } from "../Translations/useLanguage";
import { useTheme } from "../../hooks/useTheme";
import { NavTranslations } from "../Translations/NavTranslations";


interface NavLeftProps {
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isOpen: boolean;
}

export const NavLeft: React.FC<NavLeftProps> = ({ setIsOpen, isOpen }) => {
  const { lang, setLang } = useLanguage();
  const { isDark, toggle } = useTheme();
  const t = NavTranslations[lang];

  return (
    <div className="flex items-center gap-4 ml-auto xl:gap-3 2xl:gap-4 xl:ml-0">

      {/* Hamburger — mobile only */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="relative z-50 flex items-center justify-center w-8 h-8 xl:hidden"
        onClick={() => setIsOpen((pv) => !pv)}
        aria-label={isOpen ? t.closeMenu : t.openMenu}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.span
              key="close"
              initial={{ opacity: 0, rotate: -45 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 45 }}
              transition={{ duration: 0.2 }}
              className="absolute"
            >
              <FiX className="text-4xl" />
            </motion.span>
          ) : (
            <motion.span
              key="open"
              initial={{ opacity: 0, rotate: 45 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: -45 }}
              transition={{ duration: 0.2 }}
              className="absolute"
            >
              <TfiLineDouble className="text-4xl" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Desktop links */}
      {t.links.map((link, index) => (
        <React.Fragment key={link.href}>
          <NavLink text={link.text} href={link.href} type={link.type} />
          {index < t.links.length - 1 && (
            <span className="hidden xl:inline text-amber-400 group-data-[solid=true]/nav:text-amber-700 dark:group-data-[solid=true]/nav:text-amber-400">•</span>
          )}
        </React.Fragment>
      ))}

      {/* Desktop lang + theme toggle */}
      <div className="items-center hidden gap-2 ml-2 xl:flex">
        <button
          type="button"
          onClick={() => setLang("pl")}
          className={`text-xs font-semibold uppercase tracking-widest transition-colors ${
            lang === "pl" ? "text-amber-400 group-data-[solid=true]/nav:text-amber-700 dark:group-data-[solid=true]/nav:text-amber-400" : "hover:text-amber-500 dark:hover:text-amber-400"
          }`}
        >
          PL
        </button>
        <span className="text-xs opacity-50">|</span>
        <button
          type="button"
          onClick={() => setLang("en")}
          className={`text-xs font-semibold uppercase tracking-widest transition-colors ${
            lang === "en" ? "text-amber-400 group-data-[solid=true]/nav:text-amber-700 dark:group-data-[solid=true]/nav:text-amber-400" : "hover:text-amber-500 dark:hover:text-amber-400"
          }`}
        >
          EN
        </button>

        <span className="text-xs opacity-50">|</span>

        <motion.button
          type="button"
          onClick={toggle}
          whileTap={{ scale: 0.85 }}
          aria-label="Toggle theme"
          className="transition-colors hover:text-amber-500 dark:hover:text-amber-400"
        >
          <AnimatePresence mode="wait">
            {isDark ? (
              <motion.span
                key="sun"
                initial={{ opacity: 0, rotate: -45 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 45 }}
                transition={{ duration: 0.2 }}
                className="block"
              >
                <FiSun className="text-base" />
              </motion.span>
            ) : (
              <motion.span
                key="moon"
                initial={{ opacity: 0, rotate: 45 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: -45 }}
                transition={{ duration: 0.2 }}
                className="block"
              >
                <FiMoon className="text-base" />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

    </div>
  );
};