import { useEffect, useRef } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { DownloadProvider } from "./components/Download";
import Footer from "./components/Footer";
import Gate from "./components/Gate";
import Header from "./components/Header";
import { useText } from "./lib/useText";
import Credits from "./pages/Credits";
import Dmca from "./pages/Dmca";
import Home from "./pages/Home";
import News from "./pages/News";
import NotFound from "./pages/NotFound";
import Report from "./pages/Report";
import Terms from "./pages/Terms";

/** Keeps the title, the language and the position on the page in step with the address. */
function usePage() {
  const { hash, pathname } = useLocation();
  const { lang, path, t } = useText();

  useEffect(() => {
    const name = path === "/" ? null : (t.pageTitles[path] ?? t.pageTitles[404]);
    document.title = name ? `${name} | WARD 21` : t.title;
    document.documentElement.lang = lang;
  }, [lang, path, t]);

  const shown = useRef(null);
  useEffect(() => {
    // Glides to a section of the same page, but a new page starts right at the section
    const behavior = shown.current === pathname ? "auto" : "instant";
    shown.current = pathname;
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior });
    else scrollTo({ top: 0, behavior: "instant" });
  }, [hash, pathname]);
}

export default function App() {
  usePage();
  const { path, t } = useText();
  const routes = [
    ["/", <Home key="home" />],
    ["/news", <News key="news" />],
    ["/credits", <Credits key="credits" />],
    ["/report_bugs", <Report key="report" />],
    ["/dmca", <Dmca key="dmca" />],
    ["/terms", <Terms key="terms" />],
  ];
  return (
    <DownloadProvider>
      <div className="site" data-page={path === "/" ? "home" : undefined}>
        <a href="#main" className="skip">
          {t.skip}
        </a>
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          <Routes>
            {["", "/si"].flatMap((prefix) =>
              routes.map(([route, page]) => <Route key={prefix + route} path={prefix + route} element={page} />),
            )}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
      <Gate />
    </DownloadProvider>
  );
}
