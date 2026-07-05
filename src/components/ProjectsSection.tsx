"use client";

import { motion } from "framer-motion";
import { ExternalLink, Code2 } from "lucide-react";
import { GithubIcon } from "@/components/icons";

interface Project {
  title: string;
  isTeam: boolean;
  description: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  teamRepoLabel?: string;
  teamRepoUrl?: string;
  renderMockup: () => React.ReactNode;
}

export default function ProjectsSection() {
  const projects: Project[] = [
    {
      title: "StarFlex Electronics",
      isTeam: false,
      description: "Developed a responsive e-commerce frontend using React featuring product browsing, cart management using Context API, reusable components, and persistent cart storage using localStorage.",
      technologies: ["React.js", "Context API", "Vite", "HTML", "CSS", "JavaScript"],
      githubUrl: "https://github.com/bharatkamble005",
      liveUrl: "https://starflex-electronics.vercel.app",
      renderMockup: () => (
        <div className="w-full h-full bg-zinc-950 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg overflow-hidden flex flex-col font-sans select-none">
          {/* Mock Browser Header */}
          <div className="flex items-center px-4 py-2 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/60">
            <div className="flex space-x-1.5 mr-4">
              <div className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-850" />
              <div className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-850" />
              <div className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-850" />
            </div>
            <div className="flex-1 bg-zinc-100 dark:bg-zinc-900 rounded text-[9px] text-zinc-400 dark:text-zinc-500 py-0.5 px-3 truncate text-center font-mono">
              starflex-electronics.vercel.app
            </div>
          </div>
          {/* Mock Content */}
          <div className="p-4 flex-1 flex flex-col justify-between bg-zinc-50/50 dark:bg-zinc-950/20">
            <div className="flex justify-between items-center pb-2 border-b border-zinc-150 dark:border-zinc-800/80">
              <div className="w-16 h-3 bg-zinc-250 dark:bg-zinc-800 rounded animate-pulse" />
              <div className="w-8 h-3 bg-zinc-200 dark:bg-zinc-850 rounded" />
            </div>
            <div className="grid grid-cols-3 gap-3 my-auto">
              {[1, 2, 3].map((i) => (
                <div key={i} className="border border-zinc-200 dark:border-zinc-800/60 rounded p-2 flex flex-col gap-1.5 bg-white dark:bg-zinc-900">
                  <div className="aspect-video rounded bg-zinc-100 dark:bg-zinc-850" />
                  <div className="w-8 h-1.5 bg-zinc-200 dark:bg-zinc-855 rounded" />
                  <div className="w-12 h-1.5 bg-zinc-150 dark:bg-zinc-850 rounded" />
                </div>
              ))}
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Bhimotsav Web Application",
      isTeam: true,
      description: "Collaborated with a team to develop a full-stack event management web application using Next.js, TypeScript, Supabase, and Prisma. My contribution focused on frontend development, responsive UI improvements, Supabase/Prisma integration, feature implementation, and bug fixes.",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Prisma"],
      teamRepoLabel: "Team Repository",
      teamRepoUrl: "https://github.com/bharatkamble005",
      liveUrl: "https://bhimotsav.in",
      renderMockup: () => (
        <div className="w-full h-full bg-zinc-950 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg overflow-hidden flex flex-col font-sans select-none">
          {/* Mock Browser Header */}
          <div className="flex items-center px-4 py-2 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/60">
            <div className="flex space-x-1.5 mr-4">
              <div className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-850" />
              <div className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-855" />
              <div className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-855" />
            </div>
            <div className="flex-1 bg-zinc-100 dark:bg-zinc-900 rounded text-[9px] text-zinc-400 dark:text-zinc-500 py-0.5 px-3 truncate text-center font-mono">
              bhimotsav.in
            </div>
          </div>
          {/* Mock Content */}
          <div className="p-4 flex-1 flex flex-col justify-center items-center bg-zinc-50/50 dark:bg-zinc-950/20">
            <div className="w-full max-w-[200px] border border-zinc-200 dark:border-zinc-800 rounded-xl p-3.5 bg-white dark:bg-zinc-900 flex flex-col gap-2.5 shadow-sm">
              <div className="flex justify-between items-center border-b border-dashed border-zinc-200 dark:border-zinc-800 pb-2">
                <span className="text-[9px] font-bold tracking-widest text-zinc-800 dark:text-zinc-300">TICKET PASS</span>
                <span className="text-[8px] text-zinc-400 dark:text-zinc-500 font-mono">BHIM-2K26</span>
              </div>
              <div className="h-6 bg-zinc-50 dark:bg-zinc-950 rounded flex items-center justify-center text-[10px] font-medium text-zinc-700 dark:text-zinc-400">
                🎫 Bhimotsav Event
              </div>
              <div className="flex justify-between items-center text-[8px] text-zinc-400 dark:text-zinc-500">
                <span>April 14</span>
                <span className="font-bold text-zinc-800 dark:text-zinc-350">CONFIRMED</span>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Mocktale Mobile Application",
      isTeam: false,
      description: "Developed a cross-platform movie discovery mobile application using React Native and Expo. Integrated TMDB API for movie data, Appwrite backend for analytics, implemented live search with debounce optimization, reusable hooks, and dynamic movie detail screens.",
      technologies: ["React Native", "Expo", "TypeScript", "NativeWind", "TMDB API", "Appwrite"],
      githubUrl: "https://github.com/bharatkamble005",
      liveUrl: "https://expo.dev",
      renderMockup: () => (
        <div className="w-full h-full bg-zinc-950 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg overflow-hidden flex flex-col font-sans select-none items-center justify-center bg-zinc-50/50 dark:bg-zinc-950/20">
          {/* Phone Shell */}
          <div className="w-[100px] h-[170px] border-4 border-zinc-300 dark:border-zinc-800 rounded-2xl bg-white dark:bg-zinc-950 p-2 flex flex-col gap-1.5 shadow-sm">
            <div className="w-10 h-1 rounded-full bg-zinc-200 dark:bg-zinc-800 mx-auto mb-0.5" />
            <div className="w-full h-4 bg-zinc-50 dark:bg-zinc-900 rounded text-[6px] text-zinc-450 dark:text-zinc-550 flex items-center px-1">
              🔍 Search...
            </div>
            <div className="grid grid-cols-2 gap-1 flex-1 overflow-hidden">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="border border-zinc-150 dark:border-zinc-900 rounded p-1 bg-zinc-50 dark:bg-zinc-900/30 flex flex-col gap-1">
                  <div className="flex-1 bg-zinc-200 dark:bg-zinc-800 rounded-sm flex items-center justify-center text-[7px]">🎬</div>
                  <div className="w-6 h-0.5 bg-zinc-300 dark:bg-zinc-700 rounded-sm" />
                </div>
              ))}
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section
      id="projects"
      className="py-20 relative bg-white dark:bg-background-dark border-t border-zinc-150 dark:border-zinc-800/60"
    >
      <div className="max-w-3xl mx-auto px-6 space-y-12">
        {/* Section Header */}
        <div className="space-y-2 text-left">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
            Projects
          </h2>
          <div className="w-12 h-0.5 bg-zinc-950 dark:bg-white" />
        </div>

        {/* Project Cards */}
        <div className="space-y-12">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              data-autoscroll-card
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              whileHover={{ scale: 1.015, y: -2 }}
              className="group relative flex flex-col gap-6 p-4 sm:p-6 rounded-2xl border border-transparent hover:border-zinc-200 dark:hover:border-zinc-700/80 hover:bg-zinc-50/80 dark:hover:bg-zinc-900/50 transition-all duration-300 -mx-4 sm:-mx-6 hover:shadow-[0_4px_32px_-4px_rgba(0,0,0,0.08)] dark:hover:shadow-[0_4px_32px_-4px_rgba(0,0,0,0.45)] cursor-default"
            >
              {/* Visual Mockup */}
              <div className="w-full h-56 bg-zinc-50 dark:bg-zinc-900/10 rounded-xl overflow-hidden p-4 flex items-center justify-center border border-zinc-200/80 dark:border-zinc-800/40">
                {project.renderMockup()}
              </div>

              {/* Project Details */}
              <div className="flex flex-col space-y-3.5 text-left">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-xl font-bold text-zinc-900 dark:text-white">
                    {project.title}
                  </h3>
                  {project.isTeam ? (
                    <span className="px-2 py-0.5 rounded text-xs font-semibold bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800">
                      👥 Team Project
                    </span>
                  ) : null}
                </div>

                <p className="text-sm text-zinc-650 dark:text-zinc-400 leading-relaxed max-w-2xl font-normal">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {project.technologies.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 text-xs font-mono rounded bg-zinc-50 dark:bg-zinc-900/50 text-zinc-500 dark:text-zinc-400 border border-zinc-200/50 dark:border-zinc-800/50"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-4 pt-3 border-t border-zinc-100 dark:border-zinc-900">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white flex items-center gap-1.5 transition-colors"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      GitHub
                    </a>
                  )}

                  {project.teamRepoLabel && project.teamRepoUrl && (
                    <a
                      href={project.teamRepoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white flex items-center gap-1.5 transition-colors"
                    >
                      <Code2 className="w-3.5 h-3.5" />
                      {project.teamRepoLabel}
                    </a>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white flex items-center gap-1.5 transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
