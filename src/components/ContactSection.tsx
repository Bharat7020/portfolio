"use client";

import { motion } from "framer-motion";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="py-32 relative overflow-hidden bg-transparent border-t border-zinc-200/50 dark:border-zinc-800/50"
    >
      <div className="max-w-3xl mx-auto px-6 relative z-10">
        <div className="p-4 sm:p-6 rounded-2xl border border-transparent hover:border-zinc-300 dark:hover:border-zinc-700/80 hover:bg-zinc-100/50 dark:hover:bg-zinc-900/40 transition-all duration-300 -mx-4 sm:-mx-6 space-y-6 flex flex-col items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
              Get In Touch
            </h2>
            <p className="text-base sm:text-lg text-zinc-650 dark:text-zinc-400 leading-relaxed max-w-xl">
              I&apos;m currently looking for new opportunities, my inbox is always open. Whether you have a question or just want to say hi, I&apos;ll try my best to get back to you!
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="pt-2"
          >
            <a
              href="mailto:bharatkamble005@gmail.com?subject=Hello%20Bharat"
              className="px-8 py-3.5 rounded-lg border-2 border-teal-500 text-teal-600 dark:text-teal-400 font-semibold tracking-wide hover:bg-teal-500/10 dark:hover:bg-teal-400/5 hover:scale-[1.03] active:scale-[0.97] transition-all duration-200 inline-block font-sans"
            >
              Say Hello
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
