"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

/** Consistent 36–44px section heading with scroll-triggered reveal */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className={`mb-12 ${align === "left" ? "text-left" : "text-center"}`}
    >
      {eyebrow && (
        <span className="inline-block rounded-full border border-accent-primary/30 bg-accent-primary/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-accent-secondary">
          {eyebrow}
        </span>
      )}
      <h2 className="mt-3 font-heading text-[36px] font-bold leading-tight tracking-tight text-text-primary sm:text-[42px]">
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-3 max-w-2xl text-base text-text-muted sm:text-lg">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
