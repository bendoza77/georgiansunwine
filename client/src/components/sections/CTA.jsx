import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Package, Leaf, Gift, Award } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "../ui/Button";

const CTABackground3D = lazy(() =>
  import("../3d/CTABackground3D").then(m => ({ default: m.CTABackground3D }))
);

const BENEFIT_ICONS = [Package, Leaf, Gift, Award];

export function CTA() {
  const { t } = useTranslation();
  const benefits = t("cta.benefits", { returnObjects: true });

  return (
    <section id="cta" className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-950 via-stone-950 to-primary-950" />
      <Suspense fallback={null}><CTABackground3D /></Suspense>
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-800/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-accent-600/10 rounded-full blur-[80px] pointer-events-none" />
      <div className="noise-overlay absolute inset-0 pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-800/70 border border-white/15 text-amber-200/90 text-xs font-medium tracking-wider uppercase mb-6"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-accent-400 animate-pulse" />
          {t("cta.badge")}
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-white leading-tight tracking-tight mb-5"
        >
          {t("cta.title")}{" "}
          <em className="gradient-text-light not-italic">{t("cta.titleHighlight")}</em>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-stone-300/80 text-lg leading-relaxed max-w-xl mx-auto mb-9"
        >
          {t("cta.description")}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-3 mb-10"
        >
          <Button
            variant="accent"
            size="lg"
            className="gap-2"
            onClick={() => document.getElementById("wines")?.scrollIntoView({ behavior: "smooth" })}
          >
            {t("cta.orderBtn")}
            <ArrowRight className="w-4 h-4" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
          >
            {t("cta.visitBtn")}
          </Button>
        </motion.div>

        {Array.isArray(benefits) && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="flex flex-wrap justify-center gap-5"
          >
            {benefits.map((benefit, i) => {
              const Icon = BENEFIT_ICONS[i] || Award;
              return (
                <div key={i} className="flex items-center gap-2 text-stone-300/70 text-sm">
                  <Icon className="w-4 h-4 text-accent-400/70" />
                  {benefit}
                </div>
              );
            })}
          </motion.div>
        )}
      </div>
    </section>
  );
}
