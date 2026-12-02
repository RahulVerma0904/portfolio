"use client";

import { motion } from "framer-motion";
import { Calendar, GraduationCap, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Education() {
  return (
    <section
      id="education"
      className="bg-bg-secondary/50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic Background"
          subtitle="Building a strong computer science foundation in Lucknow."
        />

        <div className="relative mx-auto max-w-3xl">
          {/* Vertical timeline line */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-5 top-4 w-[2px] bg-gradient-to-b from-[var(--accent-primary)] via-[var(--accent-secondary)] to-border-subtle sm:left-6"
          />

          <div className="space-y-8">
            {portfolioData.education.map((edu, idx) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: "easeOut",
                }}
                className="relative pl-14 sm:pl-16"
              >
                {/* Timeline node */}
                <div
                  aria-hidden="true"
                  className={`absolute left-2.5 top-6 flex h-6 w-6 items-center justify-center rounded-full border-2 sm:left-3.5 ${
                    edu.isCurrent
                      ? "border-accent-secondary bg-accent-primary shadow-[0_0_16px_var(--accent-glow)]"
                      : "border-border-subtle bg-bg-surface"
                  }`}
                >
                  <GraduationCap
                    className={`h-3 w-3 ${
                      edu.isCurrent ? "text-white" : "text-text-muted"
                    }`}
                  />
                </div>

                {/* Timeline Card */}
                <div className="portfolio-card p-6" data-cursor-label="Academic Journey">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="font-heading text-xl font-bold text-text-primary">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 text-base font-medium text-accent-secondary">
                        {edu.institution}
                      </p>
                    </div>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        edu.isCurrent
                          ? "border border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                          : "border border-border-subtle bg-bg-secondary text-text-muted"
                      }`}
                    >
                      {edu.status}
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-text-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-4 w-4 text-accent-primary" />
                      {edu.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-accent-secondary" />
                      {edu.location}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-1.5 text-sm text-text-muted">
                    {edu.highlights.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-secondary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
