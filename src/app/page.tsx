"use client";

import { useMemo } from "react";
import { MotionConfig } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { useActiveSection } from "@/hooks/useActiveSection";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { CustomCursorGlow } from "@/components/ui/CustomCursorGlow";
import { ContextCursor } from "@/components/ui/ContextCursor";
import { BackToTop } from "@/components/ui/BackToTop";
import { ChatWidget } from "@/components/ui/ChatWidget";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Education } from "@/components/sections/Education";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  const sectionIds = useMemo(
    () => portfolioData.navLinks.map((link) => link.href.replace("#", "")),
    []
  );
  const activeSection = useActiveSection(sectionIds);

  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress />
      <CustomCursorGlow />
      <ContextCursor />
      <Navbar activeSection={activeSection} />

      <main className="relative z-10 overflow-x-clip">
        <Hero />
        <About />
        <Skills />
        <Education />
        <Projects />
        <Experience />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
      <ChatWidget />
    </MotionConfig>
  );
}
