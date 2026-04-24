import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ThemeProvider } from "./context/ThemeContext";
import { SiteDataProvider } from "./context/SiteDataContext";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";

function AppShell() {
  const { i18n } = useTranslation();

  useEffect(() => {
    document.documentElement.lang = i18n.language.startsWith("ka") ? "ka" : "en";
  }, [i18n.language]);

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<Home scrollTo="about" />} />
        <Route path="/wines" element={<Home scrollTo="wines" />} />
        <Route path="/visit" element={<Home scrollTo="contact" />} />
        <Route path="/testimonials" element={<Home scrollTo="testimonials" />} />
        <Route path="/contact" element={<Home scrollTo="contact" />} />
        <Route path="/journal" element={<Home />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <SiteDataProvider>
          <AppShell />
        </SiteDataProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
