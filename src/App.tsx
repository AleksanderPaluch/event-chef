import { MotionConfig } from "framer-motion";
import { Suspense, lazy, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Nav } from "./components/Nav/Nav";
import { PageLoader } from "./components/Loader/Loader";
import { Seo } from "./components/Seo/Seo";
import { PAGES, SERVICE_PAGE_IDS, pageFromPath } from "./data/pages";

const HomePage = lazy(() => import("./pages/HomePage"));
const ServicePage = lazy(() => import("./pages/ServicePage"));
const PrivacyPage = lazy(() => import("./pages/PrivacyPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

const LANGS = ["pl", "en"] as const;

function ScrollToTop() {
  const { pathname } = useLocation();
  // Zmiana języka na tej samej podstronie nie przewija jej do góry.
  const page = pageFromPath(pathname) ?? pathname;
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [page]);
  return null;
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Seo />
        <ScrollToTop />
        <Nav />
        <Suspense fallback={<PageLoader />}>
          <Routes>
            {LANGS.flatMap((lang) => [
              <Route key={`home-${lang}`} path={PAGES.home[lang].path} element={<HomePage />} />,
              <Route key={`privacy-${lang}`} path={PAGES.privacy[lang].path} element={<PrivacyPage />} />,
              ...SERVICE_PAGE_IDS.map((id) => (
                <Route
                  key={`${id}-${lang}`}
                  path={PAGES[id][lang].path}
                  element={<ServicePage key={id} id={id} />}
                />
              )),
            ])}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
