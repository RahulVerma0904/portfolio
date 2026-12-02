"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { GitHubIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RippleButton } from "@/components/ui/RippleButton";

const { contact } = portfolioData;

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorBanner, setErrorBanner] = useState("");

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim()) next.name = "Please enter your name.";
    if (!email.trim()) {
      next.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = "Please enter a valid email address.";
    }
    if (!message.trim() || message.trim().length < 10) {
      next.message = "Please enter a message (at least 10 characters).";
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    setErrorBanner("");

    if (Object.keys(validationErrors).length > 0) return;

    setStatus("submitting");

    try {
      const endpoint = contact.formspreeEndpoint || "/api/contact";
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(
          data?.error || "Failed to send message. Please try again."
        );
      }

      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      setStatus("error");
      setErrorBanner(
        err instanceof Error ? err.message : "Something went wrong. Please email me directly."
      );
    }
  };

  const contactCards = [
    {
      label: "Email",
      value: contact.email,
      href: `mailto:${contact.email}`,
      icon: Mail,
      external: false,
      cursorLabel: "Send an Email",
    },
    {
      label: "Phone",
      value: contact.phone,
      href: `tel:${contact.phone.replace(/\s+/g, "")}`,
      icon: Phone,
      external: false,
      cursorLabel: "Call Rahul",
    },
    {
      label: "WhatsApp",
      value: `Message on WhatsApp (${contact.phone})`,
      href: `https://wa.me/${contact.phone.replace(/\D/g, "")}`,
      icon: WhatsAppIcon,
      external: true,
      cursorLabel: "Chat on WhatsApp",
    },
    {
      label: "Location",
      value: contact.location,
      href: "https://maps.google.com/?q=Lucknow,Uttar+Pradesh,India",
      icon: MapPin,
      external: true,
      cursorLabel: "View on Map",
    },
    {
      label: "GitHub",
      value: "github.com/RahulVerma0904",
      href: contact.socials.github,
      icon: GitHubIcon,
      external: true,
      cursorLabel: "Open GitHub",
    },
    {
      label: "LinkedIn",
      value: "Connect on LinkedIn",
      href: contact.socials.linkedin,
      icon: LinkedInIcon,
      external: true,
      cursorLabel: "Open LinkedIn",
    },
    {
      label: "Instagram",
      value: "@rahulverma_09",
      href: contact.socials.instagram,
      icon: InstagramIcon,
      external: true,
      cursorLabel: "Open Instagram",
    },
  ];

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's Connect"
          subtitle="Looking for a Full Stack Developer intern? Feel free to reach out via the form or any of the channels below."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="portfolio-card p-6 sm:p-8 lg:col-span-7"
          >
            {status === "success" ? (
              <div className="flex min-h-[320px] flex-col items-center justify-center text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="mt-4 font-heading text-2xl font-bold text-text-primary">
                  Message Sent!
                </h3>
                <p className="mt-2 max-w-md text-sm text-text-muted">
                  Thank you for reaching out. I&apos;ll get back to you as soon as possible.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-6 cursor-pointer rounded-xl border border-border-subtle px-4 py-2 text-sm font-medium text-text-primary transition-colors hover:border-accent-primary"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-sm font-medium text-text-primary"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    className="w-full rounded-xl border border-border-subtle bg-bg-secondary/70 px-4 py-3 text-sm text-text-primary placeholder:text-text-muted/60 focus:border-accent-primary focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-sm font-medium text-text-primary"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full rounded-xl border border-border-subtle bg-bg-secondary/70 px-4 py-3 text-sm text-text-primary placeholder:text-text-muted/60 focus:border-accent-primary focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-sm font-medium text-text-primary"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about the internship opportunity or project..."
                    aria-invalid={Boolean(errors.message)}
                    className="w-full resize-none rounded-xl border border-border-subtle bg-bg-secondary/70 px-4 py-3 text-sm text-text-primary placeholder:text-text-muted/60 focus:border-accent-primary focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
                  )}
                </div>

                {status === "error" && errorBanner && (
                  <p className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-400">
                    {errorBanner}
                  </p>
                )}

                <RippleButton
                  type="submit"
                  variant="primary"
                  className="w-full sm:w-auto"
                  cursorLabel="Send Message"
                >
                  <span>
                    {status === "submitting" ? "Sending..." : "Send Message"}
                  </span>
                  <Send className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </RippleButton>
              </form>
            )}
          </motion.div>

          {/* Clickable Contact Cards */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
            className="flex flex-col gap-3.5 lg:col-span-5"
          >
            {contactCards.map((card) => {
              const Icon = card.icon;
              return (
                <a
                  key={card.label}
                  href={card.href}
                  target={card.external ? "_blank" : undefined}
                  rel={card.external ? "noopener noreferrer" : undefined}
                  data-cursor-label={card.cursorLabel}
                  className="portfolio-card group flex items-center gap-4 p-4"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--accent-primary)]/20 to-[var(--accent-secondary)]/20 text-accent-secondary transition-transform duration-200 group-hover:scale-110">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-wider text-text-muted">
                      {card.label}
                    </p>
                    <p className="truncate font-heading text-sm font-semibold text-text-primary sm:text-base">
                      {card.value}
                    </p>
                  </div>
                </a>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
