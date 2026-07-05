"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { name: "About",     href: "about" },
  { name: "Projects",  href: "projects" },
  { name: "Education", href: "education" },
  { name: "Contact",   href: "contact" },
];

export default function Navbar() {
  const [visible, setVisible]       = useState(false); // only shows after hero
  const [active,  setActive]        = useState("");
  const [open,    setOpen]          = useState(false);
  const [scrolled, setScrolled]     = useState(false);

  // Show navbar once user scrolls past the hero section
  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById("hero");
      if (!hero) return;
      const heroBottom = hero.getBoundingClientRect().bottom;
      setVisible(heroBottom <= 0);
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track active section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );
    NAV_ITEMS.forEach(({ href }) => {
      const el = document.getElementById(href);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top, behavior: "smooth" });
    setOpen(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.header
          key="navbar"
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -80, opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
            scrolled
              ? "bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md shadow-[0_1px_0_0_rgba(0,0,0,0.06)] dark:shadow-[0_1px_0_0_rgba(255,255,255,0.04)]"
              : "bg-white/90 dark:bg-zinc-950/90 backdrop-blur-sm"
          }`}
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-12 h-16 flex items-center justify-between">

            {/* ── Logo + Name ── */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center gap-3 group"
            >
              {/* BK. monogram */}
              <span className="text-xl font-black tracking-tight text-zinc-950 dark:text-white font-mono">
                BK<span className="text-accent-indigo">.</span>
              </span>
              <span className="hidden sm:block text-xs font-semibold tracking-[0.2em] uppercase text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-800 dark:group-hover:text-zinc-200 transition-colors">
                Bharat Kamble
              </span>
            </button>

            {/* ── Desktop Nav ── */}
            <nav className="hidden md:flex items-center gap-8">
              {NAV_ITEMS.map(({ name, href }) => {
                const isActive = active === href;
                return (
                  <button
                    key={name}
                    onClick={() => scrollTo(href)}
                    className={`relative text-sm font-medium tracking-wide transition-colors duration-200 pb-0.5 ${
                      isActive
                        ? "text-zinc-950 dark:text-white"
                        : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
                    }`}
                  >
                    {name}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute -bottom-0.5 left-0 right-0 h-[2px] bg-zinc-950 dark:bg-white rounded-full"
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* ── Mobile hamburger ── */}
            <button
              className="md:hidden p-2 text-zinc-600 dark:text-zinc-400"
              onClick={() => setOpen((o) => !o)}
              aria-label="Toggle menu"
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {/* ── Mobile drawer ── */}
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.22 }}
                className="md:hidden overflow-hidden bg-white/98 dark:bg-zinc-950/98 border-t border-zinc-100 dark:border-zinc-800/50"
              >
                <div className="px-6 py-4 flex flex-col gap-1">
                  {NAV_ITEMS.map(({ name, href }) => (
                    <button
                      key={name}
                      onClick={() => scrollTo(href)}
                      className={`text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                        active === href
                          ? "bg-zinc-100 dark:bg-zinc-800 text-zinc-950 dark:text-white"
                          : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
                      }`}
                    >
                      {name}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.header>
      )}
    </AnimatePresence>
  );
}
