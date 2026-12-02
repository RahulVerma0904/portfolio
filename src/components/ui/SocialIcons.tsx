"use client";

import { GitHubIcon, InstagramIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { portfolioData } from "@/data/portfolio";

interface SocialIconsProps {
  size?: "sm" | "md";
}

/** Social icon links with scale-up, color shift, and hover tooltips */
export function SocialIcons({ size = "md" }: SocialIconsProps) {
  const { github, linkedin, instagram } = portfolioData.contact.socials;

  const items = [
    {
      name: "GitHub",
      href: github,
      icon: GitHubIcon,
    },
    {
      name: "LinkedIn",
      href: linkedin,
      icon: LinkedInIcon,
    },
    ...(instagram
      ? [
          {
            name: "Instagram",
            href: instagram,
            icon: InstagramIcon,
          },
        ]
      : []),
  ];

  const boxClass = size === "sm" ? "h-9 w-9" : "h-11 w-11";
  const iconClass = size === "sm" ? "h-4 w-4" : "h-5 w-5";

  return (
    <div className="flex items-center gap-3">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.name}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.name}
            data-cursor-label={`Open ${item.name}`}
            className={`group relative flex ${boxClass} items-center justify-center rounded-xl border border-border-subtle bg-bg-surface text-text-muted transition-all duration-200 hover:scale-110 hover:border-accent-primary/60 hover:text-accent-secondary`}
          >
            <Icon className={iconClass} />
            {/* Tooltip */}
            <span
              role="tooltip"
              className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-border-subtle bg-bg-surface px-2.5 py-1 text-xs font-medium text-text-primary opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100"
            >
              {item.name}
            </span>
          </a>
        );
      })}
    </div>
  );
}
