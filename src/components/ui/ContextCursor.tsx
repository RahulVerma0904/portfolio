"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { Sparkles } from "lucide-react";

const SECTION_LABELS: Record<string, string> = {
  hero: "Hello!",
  about: "About Rahul",
  skills: "Rahul's Tech Stack",
  education: "Education of Rahul",
  projects: "Explore Projects",
  experience: "Ready to Contribute",
  contact: "Let's Connect!",
  footer: "Back to Top?",
};

/**
 * Desktop-only context-aware custom cursor:
 * Renders a crisp pointer icon with a curved pill/speech-bubble label
 * that updates dynamically based on the hovered section or card.
 */
export function ContextCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState("Hello!");

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springX = useSpring(cursorX, { damping: 32, stiffness: 360, mass: 0.4 });
  const springY = useSpring(cursorY, { damping: 32, stiffness: 360, mass: 0.4 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!finePointer || reducedMotion) return;

    const frame = requestAnimationFrame(() => setEnabled(true));

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);

      const target = document.elementFromPoint(e.clientX, e.clientY);
      if (!target) return;

      // 1. Check for explicit element override (e.g. project cards)
      const customEl = target.closest<HTMLElement>("[data-cursor-label]");
      if (customEl?.dataset.cursorLabel) {
        setLabel(customEl.dataset.cursorLabel);
        return;
      }

      // 2. Check for footer
      if (target.closest("footer")) {
        setLabel(SECTION_LABELS.footer);
        return;
      }

      // 3. Check closest section[id]
      const section = target.closest<HTMLElement>("section[id]");
      if (section?.id && SECTION_LABELS[section.id]) {
        setLabel(SECTION_LABELS[section.id]);
        return;
      }

      setLabel("Hello!");
    };

    const handleMouseLeave = () => setVisible(false);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [cursorX, cursorY]);

  if (!enabled || !visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9999] flex items-start"
      style={{
        x: springX,
        y: springY,
      }}
    >
      {/* Pointer Icon */}
      <div className="flex h-5 w-5 -translate-x-1 -translate-y-1 items-center justify-center rounded-full border border-accent-secondary bg-bg-primary/90 shadow-[0_0_12px_var(--accent-glow)]">
        <span className="h-2 w-2 rounded-full bg-accent-gold" />
      </div>

      {/* Curved Bubble Box coming out from the icon */}
      <div className="ml-1.5 mt-2.5 flex items-center gap-1.5 whitespace-nowrap rounded-2xl rounded-tl-sm border border-accent-secondary/50 bg-bg-surface/95 px-3 py-1.5 text-xs font-semibold tracking-wide text-text-primary shadow-lg backdrop-blur-md">
        <Sparkles className="h-3 w-3 shrink-0 text-accent-gold" />
        <AnimatePresence mode="wait">
          <motion.span
            key={label}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.14, ease: "easeOut" }}
          >
            {label}
          </motion.span>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
