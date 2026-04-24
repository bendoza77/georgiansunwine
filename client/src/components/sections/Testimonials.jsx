import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { useTranslation } from "react-i18next";
import { SectionTitle } from "../ui/SectionTitle";
import { TESTIMONIALS_META } from "../../constants";
import { cn } from "../../utils/cn";

function Stars({ count }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-3.5 h-3.5 fill-accent-400 text-accent-400" />
      ))}
    </div>
  );
}

export function Testimonials() {
  const { t } = useTranslation();
  const items = t("testimonials.items", { returnObjects: true });

  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-stone-50 dark:bg-stone-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center mb-12 lg:mb-16">
          <SectionTitle
            eyebrow={t("testimonials.eyebrow")}
            title={t("testimonials.title")}
            highlight={t("testimonials.titleHighlight")}
            description={t("testimonials.description")}
          />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.isArray(items) && items.map((item, i) => {
            const meta = TESTIMONIALS_META[i] || TESTIMONIALS_META[0];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.65, delay: i * 0.08 }}
                className={cn(
                  "flex flex-col gap-4 p-6 rounded-3xl bg-white dark:bg-stone-900",
                  "border border-stone-200 dark:border-stone-800",
                  "hover:shadow-lg hover:shadow-stone-900/6 hover:-translate-y-0.5 transition-all duration-300"
                )}
              >
                <Stars count={meta.rating} />
                <p className="text-stone-600 dark:text-stone-300 text-sm leading-relaxed flex-1">
                  "{item.text}"
                </p>
                <div className="flex items-center gap-3 pt-3 border-t border-stone-100 dark:border-stone-800">
                  <div className={cn(
                    "w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-semibold shrink-0",
                    meta.color
                  )}>
                    {meta.avatar}
                  </div>
                  <div>
                    <p className="text-stone-900 dark:text-stone-100 text-sm font-medium leading-snug">
                      {item.name}
                    </p>
                    <p className="text-stone-400 dark:text-stone-500 text-xs">
                      {item.role} · {item.location}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
