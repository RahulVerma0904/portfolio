"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TechText } from "@/components/ui/TechText";

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [visible, setVisible] = useState(true);
  const touchStartYRef = useRef<number | null>(null);
  const wheelAccumRef = useRef(0);

  const dismiss = useCallback(() => {
    setVisible(false);
  }, []);

  // Lock background scroll while the intro screen is active
  useEffect(() => {
    if (!visible) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [visible]);

  // Advance to the main webpage on scroll (wheel, touch swipe, or keyboard)
  useEffect(() => {
    if (!visible) return;

    const handleWheel = (e: WheelEvent) => {
      wheelAccumRef.current += Math.abs(e.deltaY);
      if (Math.abs(e.deltaY) >= 12 || wheelAccumRef.current >= 24) {
        dismiss();
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        touchStartYRef.current = e.touches[0].clientY;
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (touchStartYRef.current === null || e.touches.length === 0) return;
      const deltaY = Math.abs(touchStartYRef.current - e.touches[0].clientY);
      if (deltaY > 24) {
        dismiss();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === "ArrowDown" ||
        e.key === "PageDown" ||
        e.key === " " ||
        e.key === "Enter"
      ) {
        e.preventDefault();
        dismiss();
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [visible, dismiss]);

  const handleExitComplete = useCallback(() => {
    onComplete();
  }, [onComplete]);

  return (
    <AnimatePresence onExitComplete={handleExitComplete}>
      {visible && (
        <motion.div
          key="splash"
          initial={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: "-100%" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-bg-primary px-6"
        >
          {/* Interactive Tech Text Wordmark */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col items-center text-center"
          >
            <TechText
              text="Rahul Verma"
              className="font-heading text-[clamp(3.25rem,11vw,8.5rem)] font-bold tracking-[-0.03em] text-white"
            />
          </motion.div>

          {/* Scroll to enter cue */}
          <motion.button
            type="button"
            onClick={dismiss}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="group absolute bottom-10 flex cursor-pointer flex-col items-center gap-2.5 text-text-secondary transition-colors hover:text-text-primary focus:outline-none"
            aria-label="Scroll to enter portfolio"
          >
            <span className="text-xs uppercase tracking-[0.25em]">
              Scroll to explore
            </span>
            <motion.span
              animate={{ y: [0, 6, 0], opacity: [0.4, 1, 0.4] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
              className="block h-6 w-[1px] bg-gradient-to-b from-white/70 to-transparent"
            />
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
