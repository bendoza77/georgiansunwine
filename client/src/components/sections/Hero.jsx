import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { ChevronDown, ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "../ui/Button";
import bottlePng from "../../assets/Screenshot_2026-04-24_150245-removebg-preview.png";

const HeroBackground3D = lazy(() =>
  import("../3d/HeroBackground3D").then(m => ({ default: m.HeroBackground3D }))
);

const FLOATING_CARDS = [
  { title: "Qvevri Aged", sub: "Clay & time" },
  { title: "Saperavi", sub: "Our flagship" },
  { title: "41°N Kakheti", sub: "Estate grown" },
];

function BottleVisual() {
  // Static image bottle (no 3D).
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Glow */}
      <div className="absolute -inset-8 bg-primary-800/10 blur-3xl rounded-full" />
      <div className="absolute -inset-8 bg-accent-600/5 blur-2xl rounded-full translate-y-10" />

      <motion.div
        initial={{ y: 14, opacity: 0, rotate: -1 }}
        animate={{ y: [0, -10, 0], rotate: [-1, 0.8, -1], opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-[420px] h-[620px] flex items-center justify-center"
      >
        <motion.img
          src={bottlePng}
          alt="Wine bottle"
          className="w-full h-full object-contain drop-shadow-[0_40px_120px_rgba(0,0,0,0.55)] select-none pointer-events-none"
          draggable={false}
          loading="lazy"
          animate={{ y: [0, -14, 0], rotate: [-0.8, 0.6, -0.8] }}
          transition={{
            duration: 4.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </motion.div>
    </div>
  );
}

export function Hero() {
  const { t } = useTranslation();
  const badges = t("hero.trustBadges", { returnObjects: true });

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-stone-950 via-primary-950 to-stone-900" />
      <Suspense fallback={null}><HeroBackground3D /></Suspense>
      <div className="absolute top-1/3 left-1/3 w-[500px] h-[500px] bg-primary-900/25 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-accent-600/8 rounded-full blur-[100px] pointer-events-none" />
      <div className="noise-overlay absolute inset-0 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left: text */}
          <div className="flex flex-col gap-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-800/70 border border-white/15 text-amber-200/90 text-xs font-medium tracking-widest uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-400 animate-pulse" />
                {t("hero.badge")}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-light text-white leading-[1.08] tracking-tight"
            >
              {t("hero.title")}
              <br />
              <em className="gradient-text-light not-italic">{t("hero.titleHighlight")}</em>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.36 }}
              className="text-stone-300/80 text-lg leading-relaxed max-w-[480px]"
            >
              {t("hero.subtitle")}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap gap-3"
            >
              <Button variant="primary" size="lg" onClick={() => scrollTo("wines")} className="gap-2">
                {t("hero.orderBtn")}
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="lg" onClick={() => scrollTo("about")}>
                {t("hero.discoverBtn")}
              </Button>
            </motion.div>

            {Array.isArray(badges) && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.65 }}
                className="flex flex-wrap gap-2"
              >
                {badges.map((badge, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-full bg-stone-800/50 border border-white/10 text-stone-300/80 text-xs"
                  >
                    {badge}
                  </span>
                ))}
              </motion.div>
            )}
          </div>

          {/* Right: wine bottle */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden lg:flex items-center justify-center"
          >
            <div className="relative" style={{ width: 440, height: 640 }}>
              <BottleVisual />
            </div>

            {/* Floating info cards (tight spacing) */}
            {FLOATING_CARDS.map((card, i) => {
              const pos = [
                "top-10 -left-10",
                "top-1/2 -left-12 -translate-y-1/2",
                "bottom-10 -left-10",
              ];
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.65 + i * 0.12 }}
                  className={`absolute ${pos[i]} bg-stone-900/85 border border-white/10 backdrop-blur-md rounded-2xl px-4 py-3 min-w-[140px] shadow-xl pointer-events-none`}
                >
                  <p className="text-white/90 text-sm font-medium">{card.title}</p>
                  <p className="text-stone-400 text-xs mt-0.5">{card.sub}</p>
                </motion.div>
              );
            })}

            {/* Ambient glow behind bottle */}
            <div className="absolute w-72 h-72 bg-primary-800/15 rounded-full blur-3xl pointer-events-none -z-10" />
          </motion.div>
        </div>
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3 }}
        onClick={() => scrollTo("stats")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-stone-500 hover:text-stone-300 transition-colors cursor-pointer"
      >
        <span className="text-[10px] tracking-[0.22em] uppercase">{t("hero.scrollLabel")}</span>
        <motion.div animate={{ y: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}>
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </motion.button>
    </section>
  );
}
