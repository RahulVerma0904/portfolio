"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SocialIcons } from "@/components/ui/SocialIcons";

export function Footer() {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setYear(new Date().getFullYear());
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border-subtle bg-bg-secondary/60">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-6 px-4 py-10 sm:px-6 md:flex-row lg:px-8">
        {/* Left: Copyright */}
        <div className="text-center md:text-left">
          <p className="font-heading text-base font-semibold text-text-primary">
            {portfolioData.personal.name}
          </p>
          <p className="mt-1 text-sm text-text-muted">
            &copy; {year} {portfolioData.personal.name}. Built with React, Tailwind CSS &amp; Framer Motion.
          </p>
        </div>

        {/* Center: Quick Links */}
        <nav aria-label="Footer Quick Links" className="flex flex-wrap justify-center gap-x-5 gap-y-2">
          {portfolioData.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-text-muted transition-colors hover:text-accent-secondary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Socials + Back to top */}
        <div className="flex items-center gap-4">
          <SocialIcons size="sm" />
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            data-cursor-label="Scroll to Top"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-border-subtle bg-bg-surface px-3.5 py-2 text-xs font-medium text-text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-primary/60 hover:text-text-primary"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
