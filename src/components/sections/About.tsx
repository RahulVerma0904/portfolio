"use client";

import { motion } from "framer-motion";
import { GraduationCap, MapPin, Sparkles, Target, User } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

const { personal } = portfolioData;

const factIcons = [GraduationCap, MapPin, Sparkles, Target];

export function About() {
  return (
    <section
      id="about"
      className="bg-bg-secondary/50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Curious Builder, Ready to Grow"
          subtitle="A quick snapshot of who I am, what I study, and where I'm headed."
        />

        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Profile Photo Placeholder with Soft Animated Glow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex justify-center lg:col-span-5"
          >
            <div className="relative" data-cursor-label="That's Rahul!">
              <div
                aria-hidden="true"
                className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-[var(--accent-primary)] to-[var(--accent-secondary)] opacity-55 blur-lg"
              />
              <div className="relative flex h-72 w-72 flex-col items-center justify-center overflow-hidden rounded-3xl border border-border-subtle bg-bg-surface p-6 text-center shadow-xl sm:h-80 sm:w-80">
                {personal.profileImage ? (
                  <img
                    src={personal.profileImage}
                    alt={`${personal.name} profile portrait`}
                    loading="lazy"
                    className="h-full w-full rounded-2xl object-cover"
                  />
                ) : (
                  <>
                    <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-[var(--accent-primary)]/20 to-[var(--accent-secondary)]/20 text-accent-secondary ring-1 ring-accent-gold/40">
                      <User className="h-12 w-12" />
                    </div>
                    <p className="mt-4 font-heading text-lg font-semibold text-text-primary">
                      {personal.name}
                    </p>
                    <p className="mt-1 text-xs text-text-muted">
                      Replace with your profile photo in{" "}
                      <code className="text-accent-secondary">portfolio.ts</code>
                    </p>
                  </>
                )}
              </div>
            </div>
          </motion.div>

          {/* Bio Paragraphs + Quick Fact Cards */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="space-y-6 lg:col-span-7"
          >
            <div className="space-y-4 text-base leading-relaxed text-text-muted sm:text-lg">
              {personal.about.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* 4 Quick-Fact Cards */}
            <div className="grid gap-4 pt-2 sm:grid-cols-2">
              {personal.about.quickFacts.map((fact, idx) => {
                const Icon = factIcons[idx % factIcons.length];
                return (
                  <div
                    key={fact.label}
                    data-cursor-label={fact.label}
                    className="portfolio-card flex items-start gap-3.5 p-4"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--accent-primary)]/20 to-[var(--accent-secondary)]/20 text-accent-gold">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-text-muted">
                        {fact.label}
                      </p>
                      <p className="mt-0.5 font-heading text-sm font-semibold text-text-primary sm:text-base">
                        {fact.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
