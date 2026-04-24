import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { NAV_LINK_KEYS } from "../../constants";
import logoImg from "../../assets/Screenshot_2026-04-24_141811-removebg-preview.png";

function FacebookIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.95C18.88 4 12 4 12 4s-6.88 0-8.59.47a2.78 2.78 0 0 0-1.95 1.95A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.53C5.12 20 12 20 12 20s6.88 0 8.59-.47a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white" />
    </svg>
  );
}

export function Footer() {
  const { t } = useTranslation();

  const social = [
    { icon: <FacebookIcon />, href: "#", label: "Facebook" },
    { icon: <InstagramIcon />, href: "#", label: "Instagram" },
    { icon: <YoutubeIcon />, href: "#", label: "YouTube" },
  ];

  return (
    <footer className="bg-stone-900 dark:bg-stone-950 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">

          {/* Brand */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-2.5 w-fit group">
              <img
                src={logoImg}
                alt="GeorgianSun Wine"
                className="h-7 w-auto object-contain opacity-80 group-hover:opacity-100 transition-opacity"
              />
              <div className="flex flex-col leading-none">
                <span className="font-display text-base font-light text-stone-100">{t("footer.brand")}</span>
                <span className="text-[10px] font-medium tracking-[0.22em] uppercase text-primary-400">{t("footer.brandSub")}</span>
              </div>
            </Link>
            <p className="text-stone-400 text-sm leading-relaxed max-w-sm">{t("footer.tagline")}</p>
            <div className="flex items-center gap-2 mt-1">
              {social.map(({ icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-stone-500 hover:text-stone-200 hover:bg-stone-800 transition-all duration-200"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-stone-200 text-sm font-medium mb-4">{t("footer.navigation")}</h3>
            <ul className="flex flex-col gap-2.5">
              {NAV_LINK_KEYS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-stone-400 hover:text-stone-200 text-sm transition-colors duration-150"
                  >
                    {t(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-stone-200 text-sm font-medium mb-4">{t("footer.contact")}</h3>
            <ul className="flex flex-col gap-2.5">
              <li className="text-stone-400 text-sm">{t("contact.address")}</li>
              <li>
                <a href="tel:+995599800800" className="text-stone-400 hover:text-stone-200 text-sm transition-colors">
                  +995 599 800 800
                </a>
              </li>
              <li>
                <a href="mailto:hello@georgiansunwine.ge" className="text-stone-400 hover:text-stone-200 text-sm transition-colors">
                  hello@georgiansunwine.ge
                </a>
              </li>
              <li className="text-stone-400 text-sm">{t("contact.hours")}</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-6 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-stone-500 text-xs">© {new Date().getFullYear()} {t("footer.copyright")}</p>
          <div className="flex items-center gap-4">
            <span className="text-stone-600 text-xs">{t("footer.drinkResponsibly")}</span>
            <a href="#" className="text-stone-500 hover:text-stone-300 text-xs transition-colors">{t("footer.privacy")}</a>
            <a href="#" className="text-stone-500 hover:text-stone-300 text-xs transition-colors">{t("footer.terms")}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
