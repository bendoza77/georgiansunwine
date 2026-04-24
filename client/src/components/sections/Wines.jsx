import { motion } from "framer-motion";
import { Wine, Leaf, Sparkles, Grape, Clock, Layers, Package, CheckCircle2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useSiteData } from "../../context/SiteDataContext";
import { SectionTitle } from "../ui/SectionTitle";
import { Button } from "../ui/Button";
import { WINES_META } from "../../constants";
import { cn } from "../../utils/cn";

const ICON_MAP = { Wine, Sunset: Grape, Leaf, Sparkles, Grape };

function WineCard({ wine, meta, index }) {
  const { t } = useTranslation();
  const Icon = ICON_MAP[meta.icon] || Wine;

  const [bg, ...rest] = meta.badgeColor.split(" ");
  const iconColor = rest.join(" ");

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8, scale: 1.01 }}
      whileTap={{ scale: 0.995 }}
      className={cn(
        "relative flex flex-col rounded-3xl border bg-white dark:bg-stone-900",
        "border-stone-200 dark:border-stone-800 overflow-hidden",
        "hover:shadow-xl hover:shadow-primary-900/10 transition-shadow duration-150 ease-out will-change-transform",
        meta.popular && "ring-2 ring-primary-600/30 dark:ring-primary-500/30"
      )}
    >
      <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, ${meta.accent}, transparent)` }} />

      <div className="flex flex-col gap-5 p-6 flex-1">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", bg)}>
            <Icon className={cn("w-5 h-5", iconColor)} />
          </div>
          <div className="flex flex-col items-end gap-1">
            <span className={cn("text-xs font-medium px-2.5 py-0.5 rounded-full", meta.badgeColor)}>
              {wine.badge}
            </span>
            <span className="text-xs text-stone-400 dark:text-stone-500">{wine.level}</span>
          </div>
        </div>

        {/* Title & desc */}
        <div>
          <h3 className="font-display text-xl font-light text-stone-900 dark:text-stone-100 leading-snug">
            {wine.title}
          </h3>
          <p className="text-stone-500 dark:text-stone-400 text-sm leading-relaxed mt-2 line-clamp-3">
            {wine.description}
          </p>
        </div>

        {/* Meta row */}
        <div className="grid grid-cols-3 gap-2 py-3 border-y border-stone-100 dark:border-stone-800">
          {[
            { Icon: Clock, label: t("wines.metaLabels.duration"), value: wine.duration },
            { Icon: Layers, label: t("wines.metaLabels.sessions"), value: wine.sessionsPerWeek },
            { Icon: Package, label: t("wines.metaLabels.groupSize"), value: wine.groupSize },
          ].map(({ Icon: MetaIcon, label, value }) => (
            <div key={label} className="flex flex-col items-center gap-1 text-center">
              <MetaIcon className="w-3.5 h-3.5 text-stone-400" />
              <span className="text-[10px] text-stone-400 dark:text-stone-500 uppercase tracking-wide">{label}</span>
              <span className="text-xs text-stone-700 dark:text-stone-300 font-medium leading-tight">{value}</span>
            </div>
          ))}
        </div>

        {/* Tasting notes */}
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wider text-stone-400 dark:text-stone-500 mb-2">
            {t("wines.whatYouTaste")}
          </p>
          <ul className="flex flex-col gap-1.5">
            {wine.features.map((feat, i) => (
              <li key={i} className="flex items-center gap-2 text-sm text-stone-600 dark:text-stone-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-primary-500 shrink-0" />
                {feat}
              </li>
            ))}
          </ul>
        </div>

        {/* Footer */}
        <div className="mt-auto flex items-center justify-between pt-4 border-t border-stone-100 dark:border-stone-800">
          <div>
            <span className="font-display text-2xl font-light text-stone-900 dark:text-stone-100">
              €{wine.price}
            </span>
            <span className="text-xs text-stone-400 ml-1">/ bottle</span>
          </div>
          <Button variant="primary" size="sm">{t("wines.orderBtn")}</Button>
        </div>
      </div>

      {meta.popular && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-primary-700 text-white text-[10px] font-medium tracking-wide uppercase shadow-lg pointer-events-none">
          {t("wines.new")}
        </div>
      )}
    </motion.article>
  );
}

export function Wines() {
  const { t } = useTranslation();
  const { siteData } = useSiteData();

  return (
    <section id="wines" className="py-20 sm:py-28 bg-stone-50 dark:bg-stone-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center mb-12 lg:mb-16">
          <SectionTitle
            eyebrow={t("wines.eyebrow")}
            title={t("wines.title")}
            highlight={t("wines.titleHighlight")}
            description={t("wines.description")}
          />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {siteData.wines.map((wine, i) => (
            <WineCard
              key={wine.slug}
              wine={wine}
              meta={WINES_META[i] || WINES_META[0]}
              index={i}
            />
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center text-stone-400 dark:text-stone-500 text-sm mt-10"
        >
          {t("wines.pairingNote")}{" "}
          <button className="text-primary-600 dark:text-primary-400 hover:underline cursor-pointer">
            {t("wines.pairingLink")}
          </button>
        </motion.p>
      </div>
    </section>
  );
}
