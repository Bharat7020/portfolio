"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { GithubIcon, LinkedinIcon, LeetcodeIcon, InstagramIcon } from "@/components/icons";

const navItems = [
  { name: "About",     href: "about" },
  { name: "Projects",  href: "projects" },
  { name: "Education", href: "education" },
  { name: "Contact",   href: "contact" },
];

const socials = [
  { icon: GithubIcon,    href: "https://github.com/Bharat7020",                         label: "GitHub" },
  { icon: LinkedinIcon,  href: "https://www.linkedin.com/in/bharat-kamble-89611b327/",  label: "LinkedIn" },
  { icon: LeetcodeIcon,  href: "https://leetcode.com/u/bharat__05/",                    label: "LeetCode" },
  { icon: InstagramIcon, href: "https://www.instagram.com/bharat._05/",                 label: "Instagram" },
];

export default function Sidebar() {
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    const container = window.innerWidth >= 1024 ? document.querySelector("main") : null;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { root: container, rootMargin: "-30% 0px -60% 0px", threshold: 0 }
    );

    navItems.forEach(({ href }) => {
      const el = document.getElementById(href);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    const mainEl = document.querySelector("main");
    if (el) {
      const isDesktop = window.innerWidth >= 1024;
      if (isDesktop && mainEl) {
        const mainRect = mainEl.getBoundingClientRect();
        const elRect = el.getBoundingClientRect();
        const top = mainEl.scrollTop + elRect.top - mainRect.top - 40;
        mainEl.scrollTo({ top, behavior: "smooth" });
      } else {
        const top = el.getBoundingClientRect().top + window.scrollY - 40;
        window.scrollTo({ top, behavior: "smooth" });
      }
    }
  };

  return (
    <div className="flex flex-col justify-between h-full py-20 px-10 xl:px-14">
      {/* Top: Identity + Nav */}
      <div className="space-y-12">
        {/* Name, role, bio */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-3"
        >
          <h1 className="text-4xl xl:text-5xl font-bold text-zinc-950 dark:text-white tracking-tight leading-[1.1]">
            BHARAT KAMBLE
          </h1>
          <p className="text-sm font-medium text-zinc-550 dark:text-zinc-400 tracking-wider">
            Bharat Kamble
          </p>
          <p className="text-sm font-medium text-zinc-550 dark:text-zinc-400 tracking-wider">
            Front End Developer
          </p>
          <p className="text-sm text-zinc-650 dark:text-zinc-500 leading-relaxed max-w-[280px] pt-1">
            Building modern, responsive, and user-friendly web applications.
          </p>
        </motion.div>

        {/* Navigation */}
        <motion.nav
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="space-y-5"
          aria-label="Page sections"
        >
          {navItems.map(({ name, href }) => {
            const isActive = activeSection === href;
            return (
              <button
                key={name}
                onClick={() => scrollTo(href)}
                className={`flex items-center gap-4 group w-full text-left transition-all duration-300 ${
                  isActive
                    ? "text-zinc-950 dark:text-white"
                    : "text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-300"
                }`}
              >
                <span
                  className={`block h-px flex-shrink-0 bg-current transition-all duration-300 ${
                    isActive ? "w-16" : "w-8 group-hover:w-12"
                  }`}
                />
                <span className="text-xs font-semibold uppercase tracking-[0.15em]">
                  {name}
                </span>
              </button>
            );
          })}
        </motion.nav>
      </div>

      {/* Bottom: Social icons */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="flex items-center gap-5"
      >
        {socials.map(({ icon: Icon, href, label }) => (
          <motion.a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="text-zinc-500 hover:text-zinc-950 dark:hover:text-white transition-colors duration-200"
            whileHover={{ scale: 1.35 }}
            whileTap={{ scale: 0.9 }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
          >
            <Icon className="w-5 h-5" />
          </motion.a>
        ))}
      </motion.div>
    </div>
  );
}
