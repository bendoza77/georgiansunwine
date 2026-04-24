import { memo } from "react";
import { motion } from "framer-motion";
import { cn } from "../../utils/cn";

export const SectionTitle = memo(function SectionTitle({ eyebrow, title, highlight, description, align = "center", light = false, className }) {
  const alignCls = { left: "items-start text-left", center: "items-center text-center", right: "items-end text-right" };

  const renderTitle = () => {
    if (!highlight) return title;
    const parts = title.split(highlight);
    return (
      <>
        {parts[0]}
        <span className={light ? "gradient-text-light" : "gradient-text"}>{highlight}</span>
        {parts[1]}
      </>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={cn("flex flex-col gap-3 max-w-2xl", alignCls[align], className)}
    >
      {eyebrow && (
        <span className={cn(
          "text-xs font-medium uppercase tracking-[0.2em] px-3 py-1 rounded-full w-fit",
          light
            ? "bg-white/15 text-amber-200"
            : "bg-primary-100 text-primary-700 dark:bg-primary-900/40 dark:text-primary-300"
        )}>
          {eyebrow}
        </span>
      )}
      <h2 className={cn(
        "font-display text-3xl sm:text-4xl md:text-5xl font-light leading-tight tracking-tight",
        light ? "text-white" : "text-stone-900 dark:text-stone-100"
      )}>
        {renderTitle()}
      </h2>
      {description && (
        <p className={cn(
          "text-base sm:text-lg leading-relaxed max-w-xl",
          light ? "text-stone-200/80" : "text-stone-500 dark:text-stone-400"
        )}>
          {description}
        </p>
      )}
    </motion.div>
  );
});
