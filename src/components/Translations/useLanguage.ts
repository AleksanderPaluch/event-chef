import { useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { langFromPath, pageFromPath, pathFor } from "../../data/pages";
import type { Lang } from "./FormTranslations";

/** Język wynika z adresu: /en/... to angielski, reszta to polski. */
export const useLanguage = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const lang = langFromPath(pathname);

  const setLang = useCallback(
    (next: Lang) => {
      if (next !== lang) navigate(pathFor(pageFromPath(pathname) ?? "home", next));
    },
    [lang, navigate, pathname],
  );

  return { lang, setLang };
};
