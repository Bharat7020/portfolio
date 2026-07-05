"use client";

import { motion } from "framer-motion";

export default function EducationSection() {
  const educationItems = [
    {
      degree: "Bachelor of Computer Science",
      institution: "AISSMS College of Engineering Pune",
      period: "2023–Current",
      detailLabel: "CGPA",
      detailValue: "8.69",
    },
    {
      degree: "Higher Secondary",
      institution: "Jawahar Navodaya Vidyalaya Palus,Sangli",
      period: "2022–2023",
      detailLabel: "Percentage",
      detailValue: "83%",
    },
    {
      degree: "Secondary",
      institution: "Jawahar Navodaya Vidyalaya Palus,Sangli",
      period: "2021",
      detailLabel: "Percentage",
      detailValue: "89%",
    },
  ];

  return (
    <section
      id="education"
      className="py-20 relative bg-white dark:bg-background-dark border-t border-zinc-150 dark:border-zinc-800/60"
    >
      <div className="max-w-3xl mx-auto px-6 text-left space-y-12">
        {/* Section Header */}
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
            Education
          </h2>
          <div className="w-12 h-0.5 bg-zinc-950 dark:bg-white" />
        </div>

        {/* Education List */}
        <div className="space-y-3">
          {educationItems.map((item, idx) => (
            <motion.div
              key={idx}
              data-autoscroll-card
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              whileHover={{ scale: 1.015, y: -2 }}
              className="group relative flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 p-4 sm:p-5 rounded-xl border border-transparent hover:border-zinc-200 dark:hover:border-zinc-700/80 hover:bg-zinc-50/80 dark:hover:bg-zinc-900/50 transition-all duration-300 -mx-4 sm:-mx-5 hover:shadow-[0_4px_32px_-4px_rgba(0,0,0,0.08)] dark:hover:shadow-[0_4px_32px_-4px_rgba(0,0,0,0.45)] cursor-default"
            >
              <div>
                <h3 className="text-lg font-bold text-zinc-900 dark:text-white">
                  {item.degree}
                </h3>
                <p className="text-sm text-zinc-550 dark:text-zinc-400 mt-1 font-medium">
                  {item.institution}
                </p>
                <p className="text-xs text-zinc-450 dark:text-zinc-500 mt-2 uppercase tracking-wide">
                  {item.detailLabel}: <span className="font-semibold text-zinc-750 dark:text-zinc-300">{item.detailValue}</span>
                </p>
              </div>
              <div className="text-sm font-medium text-zinc-450 dark:text-zinc-550 font-mono whitespace-nowrap">
                {item.period}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
