"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import Sidebar from "@/components/Sidebar";
import AboutSection from "@/components/AboutSection";
import ProjectsSection from "@/components/ProjectsSection";
import EducationSection from "@/components/EducationSection";
import ContactSection from "@/components/ContactSection";
import CustomCursor from "@/components/CustomCursor";
import CursorGlow from "@/components/CursorGlow";
import LoadingIntro from "@/components/LoadingIntro";
import AutoScrollDemo from "@/components/AutoScrollDemo";
import Footer from "@/components/Footer";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [showMain, setShowMain] = useState(false);
  const [showAutoScroll, setShowAutoScroll] = useState(false);

  const handleLoadingComplete = useCallback(() => {
    setIsLoading(false);
    setShowMain(true);
    setTimeout(() => setShowAutoScroll(true), 700);
  }, []);

  const handleAutoScrollDone = useCallback(() => {
    setShowAutoScroll(false);
  }, []);

  return (
    <>
      {isLoading && (
        <LoadingIntro onComplete={handleLoadingComplete} />
      )}

      {showAutoScroll && (
        <AutoScrollDemo onDone={handleAutoScrollDone} />
      )}

      <div className="bg-gradient-to-br from-violet-100/30 via-slate-50 to-blue-100/20 dark:from-background-dark dark:to-background-dark text-zinc-900 dark:text-zinc-100 min-h-screen lg:h-screen lg:overflow-hidden cursor-none selection:bg-accent-indigo/20 relative overflow-hidden">
        {/* Subtle Grid Background */}
        <div className="absolute inset-0 grid-bg opacity-35 dark:opacity-15 pointer-events-none" />

        {/* Decorative Blur Orbs */}
        <div className="absolute top-[-10%] left-[-10%] w-[50%] aspect-square rounded-full bg-accent-indigo/10 dark:bg-accent-indigo/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[20%] right-[-10%] w-[45%] aspect-square rounded-full bg-accent-violet/10 dark:bg-accent-violet/5 blur-[120px] pointer-events-none" />

        <CustomCursor />
        <CursorGlow />

        <motion.div
          key="main-content"
          initial={{ opacity: 0 }}
          animate={{ opacity: showMain ? 1 : 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="max-w-screen-xl mx-auto lg:flex relative z-10 lg:border-l lg:border-r border-zinc-200 dark:border-zinc-800/40 lg:h-screen"
        >
          {/* ── Left Sidebar: sticky, full viewport height ── */}
          <aside className="hidden lg:flex lg:h-screen lg:w-[40%] xl:w-[42%] flex-shrink-0">
            <Sidebar />
          </aside>

          {/* ── Mobile header (small screens only) ── */}
          <div className="lg:hidden px-8 pt-12 pb-6 border-b border-zinc-200 dark:border-zinc-800/50">
            <h1 className="text-3xl font-bold text-zinc-950 dark:text-white">Bharat Kamble</h1>
            <p className="text-accent-indigo text-sm mt-2 font-semibold font-mono tracking-wider uppercase text-xs">
              Computer Science Student // Front End Developer
            </p>
          </div>

          {/* ── Right: scrollable sections ── */}
          <main className="flex-1 lg:h-screen lg:overflow-y-auto lg:pt-20 scroll-smooth no-scrollbar">
            <AboutSection />
            <ProjectsSection />
            <EducationSection />
            <ContactSection />
            <Footer />
          </main>
        </motion.div>
      </div>
    </>
  );
}
