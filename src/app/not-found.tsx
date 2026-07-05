"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100 flex flex-col items-center justify-center relative overflow-hidden px-6">
      {/* Decorative glows */}
      <div className="absolute top-1/2 left-1/2 w-[35rem] h-[35rem] rounded-full glow-spot opacity-20 pointer-events-none -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center text-center space-y-6 max-w-md">
        {/* Floating 404 digits */}
        <div className="relative">
          <motion.h1
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 100, damping: 10 }}
            className="text-8xl md:text-9xl font-extrabold tracking-tight bg-gradient-to-r from-accent-indigo via-accent-violet to-pink-500 bg-clip-text text-transparent filter drop-shadow-lg"
          >
            404
          </motion.h1>
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute -top-6 -right-6 text-2xl"
          >
            🚀
          </motion.div>
        </div>

        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-white">Lost in Space?</h2>
          <p className="text-sm text-zinc-400 leading-relaxed">
            The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
          </p>
        </div>

        {/* Home Button CTA */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="pt-4"
        >
          <Link
            href="/"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-accent-indigo to-accent-violet text-white font-semibold flex items-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg hover:shadow-accent-indigo/20"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
