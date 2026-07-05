"use client";

import { motion } from "framer-motion";
import { Download } from "lucide-react";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-20 relative bg-transparent border-t border-zinc-200/50 dark:border-zinc-800/60"
    >
      <div className="max-w-3xl mx-auto px-6 text-left space-y-12">
        {/* Section Header */}
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
            About Me
          </h2>
          <div className="w-12 h-0.5 bg-zinc-950 dark:bg-white" />
        </div>

        {/* Hover card content wrapper */}
        <div className="p-4 sm:p-6 rounded-2xl border border-transparent hover:border-zinc-300 dark:hover:border-zinc-700/80 hover:bg-zinc-100/50 dark:hover:bg-zinc-900/40 transition-all duration-300 -mx-4 sm:-mx-6 space-y-8">
          {/* Text columns */}
          <div className="space-y-6 text-base text-zinc-650 dark:text-zinc-400 leading-relaxed">
            <p>
              I am a Computer Science student currently pursuing my Bachelor&apos;s degree with an academic standing of <strong>8.69 CGPA</strong> at <strong>AISSMS College of Engineering</strong> (2023–2027).
            </p>
            <p>
              I enjoy transforming ideas into interactive, fast, and responsive web applications using React, Next.js, and modern web technologies. I am continuously improving my development skills by building real-world projects and solving Data Structures & Algorithms problems.
            </p>
            <p>
              For me, clean code and user experience are key. I enjoy collaborating in team environments, as shown in my recent project works, and exploring backend data integrations with database tools like Supabase and Prisma.
            </p>
          </div>

          {/* View Resume Button */}
          <div className="pt-2">
            <a
              href="/Bharat_Resume.pdf"
              download="Bharat_Resume.pdf"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-transparent hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-800 dark:text-zinc-200 text-sm font-semibold transition-all duration-200"
            >
              View Resume <Download className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
