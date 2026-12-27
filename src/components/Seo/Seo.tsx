import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { PAGES, absoluteUrl, alternates, langFromPath, pageFromPath } from "../../data/pages";

const setMeta = (name: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.name = name;
    document.head.append(el);
  }
  el.content = content;
};

const addLink = (rel: string, href: string, hreflang?: string) => {
  const el = document.createElement("link");
  el.rel = rel;
  el.href = href;
  if (hreflang) el.hreflang = hreflang;
  document.head.append(el);
};

/** Aktualizuje tytuł, opis, canonical i hreflang przy przechodzeniu między podstronami. */
export const Seo = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const lang = langFromPath(pathname);
    const id = pageFromPath(pathname);
    const meta = id && PAGES[id][lang];

    document.documentElement.lang = lang;
    document.head
      .querySelectorAll('link[rel="canonical"], link[rel="alternate"][hreflang]')
      .forEach((el) => el.remove());

    if (!id || !meta) {
      document.title = "404 | Event Chef";
      setMeta("robots", "noindex");
      return;
    }

    document.title = meta.title;
    setMeta("description", meta.description);
    setMeta("robots", "index, follow");
    addLink("canonical", absoluteUrl(meta.path));
    alternates(id).forEach((a) => addLink("alternate", a.href, a.hreflang));
  }, [pathname]);

  return null;
};
