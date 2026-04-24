import { useTranslation } from "react-i18next";
import { cn } from "../../utils/cn";

export function LanguageSwitcher({ scrolled, mobile }) {
  const { i18n } = useTranslation();
  const current = i18n.language.startsWith("ka") ? "ka" : "en";
  const next = current === "en" ? "ka" : "en";

  const toggle = () => i18n.changeLanguage(next);

  if (mobile) {
    return (
      <button
        onClick={toggle}
        className="w-full text-left px-4 py-3 rounded-xl text-sm font-medium text-stone-600 hover:text-primary-800 hover:bg-primary-50 dark:text-stone-400 dark:hover:text-white dark:hover:bg-white/10 transition-colors duration-150"
      >
        {next === "ka" ? "ქართული" : "English"}
      </button>
    );
  }

  return (
    <button
      onClick={toggle}
      className={cn(
        "px-3 py-1.5 rounded-lg text-xs font-medium border transition-all duration-200",
        scrolled
          ? "border-stone-300 text-stone-600 hover:border-primary-400 hover:text-primary-700 dark:border-stone-700 dark:text-stone-300 dark:hover:border-primary-500 dark:hover:text-primary-400"
          : "border-white/30 text-white/80 hover:border-white hover:text-white"
      )}
    >
      {next === "ka" ? "ქარ" : "ENG"}
    </button>
  );
}
