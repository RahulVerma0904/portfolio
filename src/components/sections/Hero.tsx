"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { RippleButton } from "@/components/ui/RippleButton";
import { SocialIcons } from "@/components/ui/SocialIcons";

const { personal } = portfolioData;

/** Smoothly cycles through roles with a realistic typing & deleting cadence */
function TypingRole({ roles }: { roles: readonly string[] }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && charIndex < current.length) {
      timeout = setTimeout(() => setCharIndex((c) => c + 1), 70);
    } else if (!isDeleting && charIndex === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex((c) => c - 1), 40);
    } else {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((i) => (i + 1) % roles.length);
      }, 250);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, roleIndex, roles]);

  return (
    <span className="inline-flex items-center font-heading text-xl font-semibold text-accent-secondary sm:text-2xl">
      <span>{roles[roleIndex].slice(0, charIndex)}</span>
      <span
        aria-hidden="true"
        className="ml-1 inline-block h-6 w-[2px] animate-pulse bg-accent-secondary"
      />
    </span>
  );
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden py-20 sm:py-28"
    >
      {/* Subtle Animated Gradient & Floating Shapes Background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -24, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -left-24 top-12 h-80 w-80 rounded-full bg-[#2563EB]/20 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -28, 0], y: [0, 26, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-24 bottom-12 h-96 w-96 rounded-full bg-[#2DD4BF]/15 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, 18, 0], y: [0, 18, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-[#FBBF24]/10 blur-3xl"
        />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8"
      >
        {/* Status Badge */}
        <motion.div variants={itemVariants} className="mb-6 inline-flex">
          <span className="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-emerald-400">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            {personal.statusBadge}
          </span>
        </motion.div>

        {/* Greeting & Name */}
        <motion.p
          variants={itemVariants}
          className="text-base font-medium text-text-muted sm:text-lg"
        >
          {personal.greeting}
        </motion.p>

        <motion.h1
          variants={itemVariants}
          className="mt-2 font-heading text-4xl font-bold tracking-tight text-text-primary sm:text-6xl lg:text-7xl"
        >
          <span className="gradient-text">{personal.name}</span>
        </motion.h1>

        {/* Typing Role */}
        <motion.div variants={itemVariants} className="mt-4 min-h-[2.25rem]">
          <TypingRole roles={personal.typingRoles} />
        </motion.div>

        {/* Short Pitch */}
        <motion.p
          variants={itemVariants}
          className="mt-5 max-w-2xl text-base leading-relaxed text-text-muted sm:text-lg"
        >
          {personal.pitch}
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          variants={itemVariants}
          className="mt-8 flex flex-wrap items-center gap-4"
        >
          <RippleButton href="#contact" variant="primary" cursorLabel="Let's Talk!">
            <span>Hire Me / Contact</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </RippleButton>

          <RippleButton
            href={personal.resumeUrl}
            download="Rahul-Kumar-Verma-Resume.pdf"
            variant="secondary"
            ariaLabel="Download Resume PDF"
            cursorLabel="See Resume"
          >
            <Download className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
            <span>Download Resume</span>
          </RippleButton>
        </motion.div>

        {/* Social Icons */}
        <motion.div variants={itemVariants} className="mt-10 flex items-center gap-4">
          <span className="text-xs font-medium uppercase tracking-widest text-text-muted">
            Connect
          </span>
          <div className="h-[1px] w-8 bg-border-subtle" />
          <SocialIcons />
        </motion.div>
      </motion.div>
    </section>
  );
}
