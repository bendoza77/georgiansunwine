import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen flex items-center justify-center bg-stone-50 dark:bg-stone-950 px-4">
      <div className="text-center flex flex-col items-center gap-6">
        <p className="font-display text-8xl font-light text-primary-200 dark:text-primary-900 select-none">404</p>
        <h1 className="font-display text-3xl font-light text-stone-900 dark:text-stone-100">
          {t("notFound.title")}
        </h1>
        <p className="text-stone-500 dark:text-stone-400 max-w-sm text-sm leading-relaxed">
          {t("notFound.desc")}
        </p>
        <div className="flex gap-3">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl font-medium px-6 py-3 text-sm bg-primary-800 text-white hover:bg-primary-700 shadow-lg transition-all duration-200"
          >
            {t("notFound.backHome")}
          </Link>
          <Link
            to="/wines"
            className="inline-flex items-center justify-center gap-2 rounded-xl font-medium px-6 py-3 text-sm border border-stone-300 text-stone-700 hover:bg-stone-100 transition-all duration-200"
          >
            {t("notFound.browseWines")}
          </Link>
        </div>
      </div>
    </div>
  );
}
