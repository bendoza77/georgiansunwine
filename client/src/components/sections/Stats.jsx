import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useSiteData } from "../../context/SiteDataContext";
import { useCounter } from "../../hooks/useCounter";
import { STATS_KEYS } from "../../constants";

function StatItem({ stat, tKey, delay }) {
  const { t } = useTranslation();
  const wrapRef = useRef(null);
  const active = useInView(wrapRef, { once: true, margin: "-60px" });
  const count = useCounter(stat.value, 2200, active);

  return (
    <div ref={wrapRef}>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center gap-2 text-center"
      >
        <div className="flex items-end gap-0.5 leading-none">
          <span className="font-display text-5xl sm:text-6xl font-light gradient-text tabular-nums">
            {count.toLocaleString()}
          </span>
          {stat.suffix && (
            <span className="font-display text-3xl sm:text-4xl font-light text-primary-600 dark:text-primary-400 mb-1">
              {stat.suffix}
            </span>
          )}
        </div>
        <p className="text-stone-500 dark:text-stone-400 text-sm leading-snug max-w-[140px]">
          {t(`stats.${tKey}`)}
        </p>
      </motion.div>
    </div>
  );
}

export function Stats() {
  const { siteData } = useSiteData();

  return (
    <section id="stats" className="py-16 sm:py-20 bg-stone-50 dark:bg-stone-950 border-b border-stone-200/60 dark:border-stone-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12">
          {siteData.stats.map((stat, i) => (
            <StatItem
              key={stat.id}
              stat={stat}
              tKey={STATS_KEYS[i]}
              delay={i * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
