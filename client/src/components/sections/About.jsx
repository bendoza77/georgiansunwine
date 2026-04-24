import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { SectionTitle } from "../ui/SectionTitle";
import { Button } from "../ui/Button";

const AboutOrb3D = lazy(() =>
  import("../3d/AboutOrb3D").then(m => ({ default: m.AboutOrb3D }))
);

export function About() {
  const { t } = useTranslation();
  const highlights = t("about.highlights", { returnObjects: true });

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="about" className="py-20 sm:py-28 bg-white dark:bg-stone-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* Left: content */}
          <div className="flex flex-col gap-8">
            <SectionTitle
              eyebrow={t("about.eyebrow")}
              title={t("about.title")}
              highlight={t("about.titleHighlight")}
              description={t("about.description")}
              align="left"
            />

            {Array.isArray(highlights) && (
              <ul className="flex flex-col gap-3">
                {highlights.map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-primary-600 dark:text-primary-400 mt-0.5 shrink-0" />
                    <span className="text-stone-600 dark:text-stone-300 text-sm leading-relaxed">{item}</span>
                  </motion.li>
                ))}
              </ul>
            )}

            <div className="flex flex-wrap gap-3">
              <Button variant="primary" onClick={() => scrollTo("wines")}>
                {t("about.viewWines")}
              </Button>
              <Button variant="secondary" onClick={() => scrollTo("contact")}>
                {t("about.getInTouch")}
              </Button>
            </div>
          </div>

          {/* Right: decorative cards */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-5"
          >
            {/* Founder quote with 3D Qvevri orb */}
            <div className="relative bg-gradient-to-br from-primary-900 to-primary-950 rounded-3xl p-8 overflow-hidden min-h-[260px]">
              <div className="absolute inset-0 rounded-3xl overflow-hidden">
                <Suspense fallback={null}><AboutOrb3D /></Suspense>
              </div>
              <div className="absolute inset-0 opacity-[0.04]" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23fff' fill-opacity='1' fill-rule='evenodd'%3E%3Ccircle cx='3' cy='3' r='1.5'/%3E%3Ccircle cx='23' cy='3' r='1.5'/%3E%3Ccircle cx='3' cy='23' r='1.5'/%3E%3Ccircle cx='23' cy='23' r='1.5'/%3E%3C/g%3E%3C/svg%3E")`
              }} />
              <blockquote className="relative z-10">
                <div className="text-5xl font-serif text-accent-400 leading-none mb-3">"</div>
                <p className="font-display text-xl sm:text-2xl font-light text-white/90 leading-relaxed italic">
                  {t("about.quote")}
                </p>
                <div className="mt-5 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent-500 flex items-center justify-center text-white text-sm font-semibold shrink-0">
                    GK
                  </div>
                  <div>
                    <p className="text-white/90 text-sm font-medium">{t("about.founder")}</p>
                    <p className="text-primary-300/60 text-xs">{t("about.founderTitle")}</p>
                  </div>
                </div>
              </blockquote>
            </div>

            {/* Small stat cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-amber-200/60 dark:border-amber-800/40 bg-amber-50 dark:bg-amber-950/30 p-5">
                <div className="flex items-end gap-1">
                  <span className="font-display text-3xl font-light text-amber-700 dark:text-amber-300">98</span>
                  <span className="text-sm mb-1 text-amber-600/70 dark:text-amber-400/70">/100</span>
                </div>
                <p className="text-xs mt-1 text-amber-600/60 dark:text-amber-400/60">{t("about.satisfactionLabel")}</p>
              </div>
              <div className="rounded-2xl border border-emerald-200/60 dark:border-emerald-800/40 bg-emerald-50 dark:bg-emerald-950/30 p-5">
                <div className="flex items-end gap-1">
                  <span className="font-display text-3xl font-light text-emerald-700 dark:text-emerald-300">4.9</span>
                  <span className="text-sm mb-1 text-emerald-600/70 dark:text-emerald-400/70">★</span>
                </div>
                <p className="text-xs mt-1 text-emerald-600/60 dark:text-emerald-400/60">{t("about.ratingLabel")}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
