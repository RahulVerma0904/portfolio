"use client";

import { useState, MouseEvent, ReactNode } from "react";

interface Ripple {
  id: number;
  x: number;
  y: number;
}

interface RippleButtonProps {
  children: ReactNode;
  href?: string;
  download?: boolean | string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: "primary" | "secondary";
  className?: string;
  ariaLabel?: string;
  cursorLabel?: string;
}

/**
 * Interactive button/link with lift on hover, glow shadow, gradient shift,
 * click ripple effect, and arrow-slide support via `group` classes.
 */
export function RippleButton({
  children,
  href,
  download,
  target,
  rel,
  onClick,
  type = "button",
  variant = "primary",
  className = "",
  ariaLabel,
  cursorLabel,
}: RippleButtonProps) {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const triggerRipple = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();
    setRipples((prev) => [...prev, { id, x, y }]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 600);
  };

  const baseStyles =
    "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-2xl px-6 py-3.5 text-sm font-semibold transition-all duration-300 ease-out cursor-pointer focus-visible:outline-2";

  const variantStyles =
    variant === "primary"
      ? "gradient-btn text-white shadow-md"
      : "border border-border-subtle bg-bg-surface text-text-primary hover:-translate-y-[3px] hover:border-accent-primary/60 hover:shadow-[0_10px_24px_-8px_var(--accent-glow)]";

  const content = (
    <>
      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden="true"
          className="animate-ripple pointer-events-none absolute h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/30"
          style={{ left: r.x, top: r.y }}
        />
      ))}
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        download={download}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        data-cursor-label={cursorLabel}
        onClick={(e) => {
          triggerRipple(e);
          onClick?.();
        }}
        className={`${baseStyles} ${variantStyles} ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      aria-label={ariaLabel}
      data-cursor-label={cursorLabel}
      onClick={(e) => {
        triggerRipple(e);
        onClick?.();
      }}
      className={`${baseStyles} ${variantStyles} ${className}`}
    >
      {content}
    </button>
  );
}
