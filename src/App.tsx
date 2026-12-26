import { Suspense, lazy, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Nav } from "./components/Nav/Nav";
import { PageLoader } from "./components/Loader/Loader";
import { Seo } from "./components/Seo/Seo";
import { PAGES, SERVICE_PAGE_IDS, pageFromPath } from "./data/pages";

const HomePage = lazy(() => import("./pages/HomePage"));
const LivePage = lazy(() => import("./pages/LivePage"));
const MasterclassPage = lazy(() => import("./pages/MasterclassPage"));
const OmakasePage = lazy(() => import("./pages/OmakasePage"));
const ServicePage = lazy(() => import("./pages/ServicePage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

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
    <BrowserRouter>
      <Seo />
      <ScrollToTop />
      <Nav />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {["", "/en"].map((prefix) => (
            <Route key={prefix} path={prefix || "/"}>
              <Route index element={<HomePage />} />
              <Route path="live" element={<LivePage />} />
              <Route path="masterclass" element={<MasterclassPage />} />
              <Route path="omakase" element={<OmakasePage />} />
            </Route>
          ))}
          {SERVICE_PAGE_IDS.map((id) => (
            <Route key={id} path={PAGES[id].pl.path} element={<ServicePage key={id} id={id} />} />
          ))}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
