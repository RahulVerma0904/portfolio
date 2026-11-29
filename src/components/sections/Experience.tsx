"use client";

import { motion } from "framer-motion";
import { Briefcase, CheckCircle2 } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

const { experience } = portfolioData;

export function Experience() {
  return (
    <section
      id="experience"
      className="bg-bg-secondary/50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Internship Readiness"
          subtitle="Focused on learning fast, collaborating well, and delivering clean code."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="portfolio-card mx-auto max-w-4xl p-6 sm:p-10"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--accent-primary)]/20 to-[var(--accent-secondary)]/20 text-accent-gold">
              <Briefcase className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-heading text-xl font-bold text-text-primary sm:text-2xl">
                {experience.headline}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-text-muted">
                {experience.subtext}
              </p>
            </div>
          </div>

          {/* What I Bring Grid */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {experience.strengths.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.4,
                  delay: 0.1 + idx * 0.06,
                  ease: "easeOut",
                }}
                className="rounded-2xl border border-border-subtle bg-bg-secondary/60 p-4 transition-colors duration-200 hover:border-accent-primary/40"
              >
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-accent-secondary" />
                  <h4 className="font-heading text-base font-semibold text-text-primary">
                    {item.title}
                  </h4>
                </div>
                <p className="mt-1.5 pl-7 text-sm leading-relaxed text-text-muted">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
