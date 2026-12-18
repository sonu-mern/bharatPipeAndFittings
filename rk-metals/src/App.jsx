import { lazy, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { constantValue } from "./utils/constantValue";
import Layout from "./components/Layout/Layout";
import ScrollManager from "./components/ScrollManager";
import ExpiredScreen from "./components/ExpiredScreen/ExpiredScreen";
import ThemeProvider from "./theme/ThemeProvider";
import A11yProvider from "./a11y/A11yProvider";
import I18nProvider from "./i18n/I18nProvider";

// Lazy loaded pages
const HomePage = lazy(() => import("./pages/HomePage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const ProductPage = lazy(() => import("./pages/ProductPage"));
const NotFound = lazy(() => import("./pages/NotFound"));
const AccessibilityPage = lazy(() => import("./pages/AccessibilityPage"));
const SitemapPage = lazy(() => import("./pages/SitemapPage"));

const isSubscriptionExpired = () => {
  try {
    if (!constantValue.expiryDateISO) return false;
    // Expires at the start of the given day (local time)
    const expiryStart = new Date(`${constantValue.expiryDateISO}T00:00:00`);
    return new Date() >= expiryStart;
  } catch {
    return false;
  }
};

const App = () => {
  const isExpired = isSubscriptionExpired();

  useEffect(() => {
    if (isExpired) document.title = "Subscription expired";
  }, [isExpired]);

  if (isExpired) return <ExpiredScreen />;

  return (
    <HelmetProvider>
      <BrowserRouter>
        <I18nProvider>
          <A11yProvider>
            <ThemeProvider>
              <ScrollManager />
              <Routes>
                {/* Optional language prefix: "/about" (English), "/hi/about", "/mr/about" */}
                <Route path=":lang?" element={<Layout />}>
                  <Route index element={<HomePage />} />
                  <Route path="about" element={<AboutPage />} />
                  <Route path="contact" element={<ContactPage />} />
                  <Route path="product/:slug" element={<ProductPage />} />
                  <Route path="accessibility" element={<AccessibilityPage />} />
                  <Route path="sitemap" element={<SitemapPage />} />
                  <Route path="*" element={<NotFound />} />
                </Route>
              </Routes>
            </ThemeProvider>
          </A11yProvider>
        </I18nProvider>
      </BrowserRouter>
    </HelmetProvider>
  );
};

export default App;
