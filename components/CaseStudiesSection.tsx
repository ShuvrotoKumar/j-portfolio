"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const caseStudies = [
  {
    id: 1,
    title: "Spotify Insights Dashboard",
    summary:
      "A web app for visualizing personalized Spotify data with playlists, listening history, and mood-based recommendations.",
    hero: "/project-1.svg",
    problem:
      "Music listeners struggle to understand their listening habits and discover new tracks that truly match their mood and context.",
    process:
      "I mapped user journeys, defined the information architecture, and designed modular cards for artists, tracks, and moods. I then implemented the UI with a reusable chart system and dark-mode theming.",
    solution:
      "A responsive dashboard that surfaces rich insights, contextual recommendations, and smart filters, making exploration feel playful instead of overwhelming.",
    features: [
      "Personalized listening insights and trends",
      "Smart playlist recommendations based on taste clusters",
      "Micro-interactions for hover states and transitions",
      "Exportable summaries for social sharing",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind", "Framer Motion", "Spotify API"],
    timeline: "8 weeks",
    role: "Product Designer & Front-end Engineer",
  },
  {
    id: 2,
    title: "Product Discovery Workspace",
    summary:
      "A collaborative workspace for aligning product teams around research, problem framing, and experiment tracking.",
    hero: "/project-2.svg",
    problem:
      "Distributed teams struggle to keep user research, product decisions, and experiments aligned in a single source of truth.",
    process:
      "I interviewed stakeholders, defined key workflows, and designed a board-based interface. Implementation focused on fast filtering, keyboard shortcuts, and accessible components.",
    solution:
      "A shared workspace where PMs, designers, and engineers can capture research, prioritize problems, and track experiments end-to-end.",
    features: [
      "Linked research notes and opportunity trees",
      "Customizable problem and experiment templates",
      "Real-time collaboration indicators",
      "Global search across decisions and learnings",
    ],
    tech: ["React", "Design Systems", "Node", "PostgreSQL"],
    timeline: "12 weeks",
    role: "Lead Product Designer",
  },
];

const containerVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function CaseStudiesSection() {
  return (
    <section className="mt-16 space-y-10">
      <div className="flex flex-col gap-2 text-left md:text-center">
        <p className="section-label text-purple-200/70">Case Studies</p>
        <h2 className="text-xl font-semibold tracking-tight text-slate-50 md:text-2xl">
          Detailed stories behind selected projects.
        </h2>
        <p className="max-w-2xl text-sm text-purple-100/80 md:mx-auto">
          From problem framing to shipped interfaces, these case studies highlight how I connect
          research, design, and engineering to deliver meaningful outcomes.
        </p>
      </div>

      <div className="space-y-8">
        {caseStudies.map((study, index) => (
          <motion.article
            key={study.id}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.08 * index, ease: "easeOut" }}
            variants={containerVariants}
            className="relative overflow-hidden rounded-3xl border border-purple-500/25 bg-gradient-to-br from-[#14041f] via-[#090015] to-[#050012] p-[1px] shadow-[0_0_50px_rgba(88,28,135,0.8)]"
          >
            <div className="relative flex flex-col gap-6 rounded-[1.45rem] bg-[#050012]/95 px-5 pb-6 pt-5 md:px-8 md:pb-8 md:pt-7">
              <div className="relative overflow-hidden rounded-2xl border border-purple-500/30 bg-[#0b0215]">
                <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-purple-500/30 via-fuchsia-500/20 to-sky-500/30 opacity-70 blur-3xl" />
                <div className="relative">
                  <Image
                    src={study.hero}
                    alt={study.title}
                    width={1280}
                    height={720}
                    className="h-64 w-full object-cover"
                  />
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-slate-50">
                      {study.title}
                    </h3>
                    <p className="mt-1 text-sm text-purple-100/85">{study.summary}</p>
                  </div>

                  <div className="grid gap-4 text-xs text-purple-100/80 md:grid-cols-3">
                    <div>
                      <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-purple-300">
                        Problem
                      </p>
                      <p className="leading-relaxed text-purple-100/80">{study.problem}</p>
                    </div>
                    <div>
                      <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-purple-300">
                        Process
                      </p>
                      <p className="leading-relaxed text-purple-100/80">{study.process}</p>
                    </div>
                    <div>
                      <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-purple-300">
                        Solution
                      </p>
                      <p className="leading-relaxed text-purple-100/80">{study.solution}</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-4 rounded-2xl bg-gradient-to-b from-[#130523]/80 via-[#0b0215] to-[#050012] p-4">
                  <div className="space-y-3 text-xs text-purple-100/85">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-purple-300">
                        Key Features
                      </p>
                      <ul className="mt-1 space-y-1.5">
                        {study.features.map((feature) => (
                          <li key={feature} className="flex gap-2">
                            <span className="mt-[3px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-purple-400 shadow-[0_0_10px_#7f5af0]" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-purple-300">
                        Tech Stack
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {study.tech.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-purple-500/50 bg-purple-500/15 px-2 py-1 text-[10px] uppercase tracking-[0.18em] text-purple-100/90"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-4 text-[11px] text-purple-200/85">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.18em] text-purple-400/90">
                          Timeline
                        </p>
                        <p className="mt-0.5 font-medium">{study.timeline}</p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.18em] text-purple-400/90">
                          Role
                        </p>
                        <p className="mt-0.5 font-medium">{study.role}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-2 flex justify-end">
                    <a
                      href="#"
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7f5af0] via-[#a855f7] to-[#ec4899] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-white shadow-[0_0_26px_#7f5af0] transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_36px_#7f5af0]"
                    >
                      View Full Case Study
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
