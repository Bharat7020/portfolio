"use client";

import { ArrowRight, Download, Mail } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function HeroSection() {
  const handleScrollTo = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      const offset = 80;
      const position = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({
        top: position,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="home"
      className="min-h-[85vh] flex items-center justify-center pt-32 pb-20 relative bg-white dark:bg-background-dark"
    >
      <div className="max-w-5xl mx-auto px-6 flex flex-col-reverse md:flex-row items-center justify-between gap-12 w-full">

        {/* Left — Text Content */}
        <div className="flex flex-col items-start text-left space-y-8 flex-1">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-3"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-zinc-950 dark:text-white leading-[1.1]">
              BHARAT KAMBLE
            </h1>
            <span className="block text-sm font-medium tracking-wide text-zinc-500 dark:text-zinc-400">
              Front End Developer
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-xl leading-relaxed"
          >
            Computer Science student passionate about building modern, responsive, and user-friendly web applications. I enjoy solving problems, learning new technologies, and developing clean, scalable software using React, Next.js, and modern web tools.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="flex flex-wrap gap-4 pt-2"
          >
            <button
              onClick={() => handleScrollTo("projects")}
              className="px-5 py-2.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-white dark:text-zinc-950 font-medium text-sm flex items-center gap-2 transition-colors shadow-sm"
            >
              View Projects
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href="/Bharat_Resume.pdf"
              download="Bharat_Resume.pdf"
              className="px-5 py-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-transparent text-zinc-800 dark:text-zinc-300 font-medium text-sm flex items-center gap-2 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors"
            >
              Resume
              <Download className="w-4 h-4" />
            </a>

            <button
              onClick={() => handleScrollTo("contact")}
              className="px-5 py-2.5 rounded-lg border border-transparent text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white font-medium text-sm flex items-center gap-2 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors"
            >
              Contact
              <Mail className="w-4 h-4" />
            </button>
          </motion.div>
        </div>

        {/* Right — Avatar Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex-shrink-0 flex items-center justify-center"
        >
          <div className="relative">
            {/* Subtle glow ring */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-zinc-300 via-zinc-100 to-zinc-400 dark:from-zinc-600 dark:via-zinc-800 dark:to-zinc-500 blur-md opacity-60 scale-105" />
            {/* Photo */}
            <div className="relative w-52 h-52 sm:w-60 sm:h-60 md:w-64 md:h-64 rounded-full overflow-hidden border-2 border-zinc-200 dark:border-zinc-700 shadow-xl">
              <Image
                src="/avatar.jpg"
                alt="Bharat Kamble"
                fill
                sizes="(max-width: 640px) 208px, (max-width: 768px) 240px, 256px"
                className="object-cover object-center"
                priority
              />
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
