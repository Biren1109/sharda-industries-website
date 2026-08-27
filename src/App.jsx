import { useEffect, useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";
import Home from "./pages/Home";
import ProductsPage from "./pages/ProductsPage";
import ProductCategoryPage from "./pages/ProductCategoryPage";
import ContactPage from "./pages/ContactPage";
import AboutPage from "./pages/AboutPage";
import InfoPage from "./pages/InfoPage";
import GalleryPage from "./pages/GalleryPage";
import DownloadsPage from "./pages/DownloadsPage";

const routes = {
  "/": Home,
  "/products": ProductsPage,
  "/about": AboutPage,
  "/contact": ContactPage,
  "/gallery": GalleryPage,
  "/downloads": DownloadsPage,
  "/infrastructure": (props) => <InfoPage {...props} slug="infrastructure" />,
  "/vision-mission": (props) => <InfoPage {...props} slug="vision-mission" />,
  "/quality-policy": (props) => <InfoPage {...props} slug="quality-policy" />,
  "/sustainability-initiatives": (props) => <InfoPage {...props} slug="sustainability-initiatives" />,
  "/exports": (props) => <InfoPage {...props} slug="exports" />,
};

export default function App() {
  const [path, setPath] = useState(() => window.location.pathname || "/");

  useEffect(() => {
    const onPopState = () => setPath(window.location.pathname || "/");
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [path]);

  const navigate = (to) => {
    if (to === window.location.pathname) return;
    window.history.pushState({}, "", to);
    setPath(to);
  };

  useEffect(() => {
    window.__navigate = navigate;
    return () => delete window.__navigate;
  }, []);

  let Page = routes[path];
  let pageProps = { navigate };

  if (!Page && path.startsWith("/products/")) {
    const slug = path.replace("/products/", "");
    Page = ProductCategoryPage;
    pageProps = { navigate, slug };
  }

  if (!Page) Page = Home;

  return (
    <div className="app-shell">
      <Header path={path} navigate={navigate} />
      <main>
        <Page {...pageProps} />
      </main>
      <Footer navigate={navigate} />
      <WhatsAppFloat />
    </div>
  );
}
