import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Moon, Sun, Menu, X } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useTheme } from "../../context/ThemeContext";
import { LanguageSwitcher } from "../ui/LanguageSwitcher";
import { NAV_LINK_KEYS } from "../../constants";
import { cn } from "../../utils/cn";
import logoImg from "../../assets/Screenshot_2026-04-24_141811-removebg-preview.png";

export function Navbar() {
  const { isDark, toggle } = useTheme();
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  const handleOrder = () => {
    if (location.pathname === "/") {
      document.getElementById("wines")?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/wines");
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-stone-50/95 dark:bg-stone-950/95 backdrop-blur-md shadow-sm border-b border-stone-200/60 dark:border-stone-800/60"
            : "bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">

            <Link to="/" className="flex items-center gap-2.5 group" aria-label="GeorgianSun Wine home">
              <img
                src={logoImg}
                alt="GeorgianSun Wine"
                className={cn(
                  "h-8 w-auto object-contain transition-all duration-300 group-hover:scale-105",
                  !scrolled && "brightness-150"
                )}
              />
              <div className="flex flex-col leading-none">
                <span className={cn(
                  "font-display text-base font-light tracking-wide transition-colors duration-300",
                  scrolled ? "text-stone-900 dark:text-stone-100" : "text-white"
                )}>
                  GeorgianSun
                </span>
                <span className={cn(
                  "text-[10px] font-medium tracking-[0.22em] uppercase transition-colors duration-300",
                  scrolled ? "text-primary-700 dark:text-primary-400" : "text-amber-200/80"
                )}>
                  Estate Wine
                </span>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
              {NAV_LINK_KEYS.map((link) => {
                const isActive = location.pathname === link.path ||
                  (link.path !== "/" && location.pathname.startsWith(link.path));
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={cn(
                      "px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200",
                      scrolled
                        ? isActive
                          ? "text-primary-800 bg-primary-50 dark:text-primary-300 dark:bg-primary-900/20"
                          : "text-stone-600 hover:text-primary-800 hover:bg-stone-100 dark:text-stone-400 dark:hover:text-stone-100 dark:hover:bg-white/10"
                        : isActive
                        ? "text-white bg-white/15"
                        : "text-white/80 hover:text-white hover:bg-white/10"
                    )}
                  >
                    {t(link.key)}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <div className="hidden sm:block">
                <LanguageSwitcher scrolled={scrolled} />
              </div>

              <button
                onClick={toggle}
                aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                className={cn(
                  "w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200",
                  scrolled
                    ? "text-stone-600 hover:bg-stone-100 dark:text-stone-400 dark:hover:bg-white/10"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                )}
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              <button
                onClick={handleOrder}
                className={cn(
                  "hidden sm:inline-flex items-center gap-2 px-5 py-2 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer",
                  scrolled
                    ? "bg-primary-800 text-white hover:bg-primary-700 shadow-md shadow-primary-900/20"
                    : "bg-white/15 text-white hover:bg-white/25 border border-white/20 backdrop-blur-sm"
                )}
              >
                {t("nav.orderNow")}
              </button>

              <button
                onClick={() => setMobileOpen((v) => !v)}
                aria-label="Toggle mobile menu"
                className={cn(
                  "lg:hidden w-9 h-9 rounded-xl flex items-center justify-center transition-colors duration-200",
                  scrolled
                    ? "text-stone-600 hover:bg-stone-100 dark:text-stone-400 dark:hover:bg-white/10"
                    : "text-white hover:bg-white/10"
                )}
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed top-16 left-0 right-0 z-40 bg-stone-50 dark:bg-stone-950 border-b border-stone-200 dark:border-stone-800 shadow-xl lg:hidden"
          >
            <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
              {NAV_LINK_KEYS.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.25 }}
                >
                  <Link
                    to={link.path}
                    className="block px-4 py-3 rounded-xl text-sm font-medium text-stone-700 hover:text-primary-800 hover:bg-primary-50 dark:text-stone-300 dark:hover:text-white dark:hover:bg-white/10 transition-colors"
                  >
                    {t(link.key)}
                  </Link>
                </motion.div>
              ))}
              <div className="mt-1">
                <LanguageSwitcher mobile />
              </div>
              <div className="pt-2 border-t border-stone-100 dark:border-stone-800">
                <button
                  onClick={handleOrder}
                  className="w-full bg-primary-800 text-white py-3 rounded-xl text-sm font-medium hover:bg-primary-700 transition-colors cursor-pointer"
                >
                  {t("nav.orderNow")}
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
