import { motion } from "framer-motion";
import { FlaskConical, Leaf, Grape, Minus, Home, Award } from "lucide-react";
import { useTranslation } from "react-i18next";
import { SectionTitle } from "../ui/SectionTitle";
import { Button } from "../ui/Button";
import { BENEFIT_COLORS, BENEFIT_ICONS } from "../../constants";

const ICONS = { FlaskConical, Leaf, Grape, Minus, Home, Award };

export function Benefits() {
  const { t } = useTranslation();
  const items = t("benefits.items", { returnObjects: true });

  return (
    <section id="benefits" className="py-20 sm:py-28 bg-white dark:bg-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 lg:mb-16">
          <SectionTitle
            eyebrow={t("benefits.eyebrow")}
            title={t("benefits.title")}
            highlight={t("benefits.titleHighlight")}
            description={t("benefits.description")}
            align="left"
          />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.isArray(items) && items.map((item, i) => {
            const colors = BENEFIT_COLORS[i] || BENEFIT_COLORS[0];
            const Icon = ICONS[BENEFIT_ICONS[i]] || Award;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.07 }}
                className="flex flex-col gap-4 p-6 rounded-2xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-800/30 hover:border-primary-200 dark:hover:border-primary-700/40 transition-colors duration-200"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colors.bg}`}>
                  <Icon className={`w-5 h-5 ${colors.icon}`} />
                </div>
                <div>
                  <h3 className="font-medium text-stone-900 dark:text-stone-100 text-base leading-snug mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-stone-500 dark:text-stone-400 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-12 p-8 rounded-3xl bg-primary-50 dark:bg-primary-950/30 border border-primary-200/60 dark:border-primary-800/40 flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          <div>
            <h3 className="font-display text-2xl font-light text-stone-900 dark:text-stone-100">
              {t("benefits.ctaTitle")}
            </h3>
            <p className="text-stone-500 dark:text-stone-400 text-sm mt-1">{t("benefits.ctaDesc")}</p>
          </div>
          <Button
            variant="primary"
            size="lg"
            onClick={() => document.getElementById("wines")?.scrollIntoView({ behavior: "smooth" })}
          >
            {t("benefits.ctaBtn")}
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
