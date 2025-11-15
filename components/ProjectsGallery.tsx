"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const filters = ["All", "Web", "Mobile", "UI", "API"] as const;

const projects = [
  {
    id: 1,
    title: "Neon Dashboard UI",
    category: "Web",
    description: "A responsive analytics dashboard with glowing charts and dark-mode aesthetics.",
    image: "/project-1.svg",
    tech: ["Next.js", "TypeScript", "Tailwind"],
  },
  {
    id: 2,
    title: "Personal Finance App",
    category: "Mobile",
    description: "Mobile-first interface for tracking budgets, upcoming bills, and savings goals.",
    image: "/project-2.svg",
    tech: ["React Native", "Expo", "REST API"],
  },
  {
    id: 3,
    title: "Design System Library",
    category: "UI",
    description: "A reusable component library with typography, color tokens, and interaction patterns.",
    image: "/project-1.svg",
    tech: ["Storybook", "Figma", "Tailwind"],
  },
  {
    id: 4,
    title: "Headless Commerce API",
    category: "API",
    description: "Flexible API layer powering carts, checkout, and order management.",
    image: "/project-2.svg",
    tech: ["Node.js", "Prisma", "PostgreSQL"],
  },
  {
    id: 5,
    title: "Portfolio Microsite",
    category: "Web",
    description: "Single-page microsite showcasing a product launch with subtle motion.",
    image: "/project-1.svg",
    tech: ["Next.js", "Framer Motion", "Tailwind"],
  },
  {
    id: 6,
    title: "Accessibility Toolkit",
    category: "UI",
    description: "Set of UI utilities focused on inclusive and accessible interactions.",
    image: "/project-2.svg",
    tech: ["ARIA", "Design Tokens", "TypeScript"],
  },
];

export default function ProjectsGallery() {
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>("All");

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return projects;
    return projects.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  return (
    <section className="mt-10 space-y-8">
      <div className="flex flex-col items-center gap-3 text-center">
        <p className="section-label text-purple-200/60">All Projects</p>
        <h2 className="text-xl font-semibold tracking-tight text-slate-50 md:text-2xl">
          Selected work, experiments, and prototypes.
        </h2>
        <p className="max-w-2xl text-sm text-purple-100/80">
          Browse through a collection of web apps, mobile concepts, interface explorations, and
          API-first projects.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        {filters.map((filter) => {
          const isActive = activeFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full border px-4 py-1.5 text-xs font-medium tracking-[0.16em] uppercase transition-all duration-200 ${
                isActive
                  ? "border-purple-400 bg-purple-500/20 text-purple-50 shadow-[0_0_18px_#7f5af0]"
                  : "border-purple-700/40 bg-[#050016]/60 text-purple-200/80 hover:border-purple-400/80 hover:bg-purple-900/30"
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeFilter}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="grid gap-6 pt-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.05 * index }}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-purple-500/20 bg-gradient-to-b from-[#140726]/95 via-[#0b0215] to-[#050012] p-[1px] shadow-[0_0_30px_rgba(17,24,39,0.9)] transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="relative flex flex-col rounded-[1rem] bg-[#050013]/95">
                <div className="relative overflow-hidden rounded-t-[1rem]">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1f0b3f] via-transparent to-transparent opacity-60" />
                  <div className="absolute -inset-3 rounded-[1.5rem] bg-gradient-to-tr from-purple-500/45 via-fuchsia-500/35 to-sky-500/40 opacity-70 blur-2xl" />
                  <div className="relative border-b border-purple-500/30 bg-[#0b0215]">
                    <Image
                      src={project.image}
                      alt={project.title}
                      width={640}
                      height={400}
                      className="h-40 w-full object-cover"
                    />
                  </div>
                </div>

                <div className="flex flex-1 flex-col gap-3 px-4 pb-4 pt-3">
                  <h3 className="text-sm font-semibold tracking-tight text-slate-50">
                    {project.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-purple-100/80">
                    {project.description}
                  </p>

                  <div className="mt-1 flex flex-wrap gap-1.5 text-[10px]">
                    {project.tech.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-purple-500/40 bg-purple-500/10 px-2 py-1 uppercase tracking-[0.16em] text-purple-100/90"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pointer-events-none absolute inset-0 rounded-2xl border border-transparent opacity-0 shadow-[0_0_25px_#7f5af0] transition-all duration-300 group-hover:border-purple-400/80 group-hover:opacity-100 group-hover:shadow-[0_0_35px_#7f5af0]" />

              <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-transparent via-transparent to-purple-500/10 opacity-0 transition-transform duration-300 group-hover:scale-[1.02] group-hover:opacity-100" />
            </motion.article>
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
