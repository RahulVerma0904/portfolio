"use client";

import { motion } from "framer-motion";
import { Clock, ExternalLink, FolderGit2 } from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Projects() {
  return (
    <section id="projects" className="py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Projects"
          title="Featured Work"
          subtitle={portfolioData.projectsNote}
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {portfolioData.projects.map((project, idx) => {
            const isComingSoon = project.status === "coming-soon";

            return (
              <motion.article
                key={project.id}
                data-cursor-label="Get to know about this"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: "easeOut",
                }}
                className="portfolio-card flex flex-col justify-between p-6"
              >
                <div>
                  {/* Shimmer / Skeleton Preview Box */}
                  <div className="shimmer-bar relative mb-5 flex h-40 w-full flex-col items-center justify-center rounded-2xl border border-border-subtle bg-bg-secondary/80 p-4">
                    {isComingSoon ? (
                      <>
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-primary/15 text-accent-secondary">
                          <Clock className="h-5 w-5" />
                        </div>
                        <span className="mt-3 rounded-full border border-accent-gold/40 bg-accent-gold/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-gold">
                          Coming Soon
                        </span>
                        {/* Skeleton lines */}
                        <div className="mt-4 flex w-3/4 flex-col gap-2 opacity-40">
                          <div className="h-2 w-full rounded-full bg-text-muted/30" />
                          <div className="mx-auto h-2 w-2/3 rounded-full bg-text-muted/30" />
                        </div>
                      </>
                    ) : (
                      <FolderGit2 className="h-10 w-10 text-accent-secondary" />
                    )}
                  </div>

                  {/* Title & Teaser */}
                  <h3 className="font-heading text-xl font-bold text-text-primary">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">
                    {project.teaser}
                  </p>
                </div>

                {/* Planned Tech Tags & Optional Links */}
                <div className="mt-6">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-border-subtle bg-bg-secondary/70 px-2.5 py-1 text-xs font-medium text-text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {!isComingSoon && (project.githubUrl || project.liveUrl) && (
                    <div className="mt-5 flex items-center gap-3 border-t border-border-subtle pt-4">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-text-muted transition-colors hover:text-accent-secondary"
                        >
                          <GitHubIcon className="h-4 w-4" />
                          Code
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-text-muted transition-colors hover:text-accent-secondary"
                        >
                          <ExternalLink className="h-4 w-4" />
                          Live Demo
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
