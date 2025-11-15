"use client";

import { motion } from "framer-motion";

const achievements = [
  {
    id: 1,
    title: "Best Product Experience", 
    org: "Design Systems Awards",
    year: "2024",
    description:
      "Recognized for crafting a cohesive design system that improved handoff and reduced design debt across teams.",
  },
  {
    id: 2,
    title: "Top Front-end Engineer", 
    org: "Tech Guild Summit",
    year: "2023",
    description:
      "Awarded for leading the rebuild of a complex dashboard into a performant, accessible, and maintainable front-end.",
  },
  {
    id: 3,
    title: "Community Speaker", 
    org: "Product & UX Meetup",
    year: "2022",
    description:
      "Spoke on bridging design and engineering through shared tooling, documentation, and design tokens.",
  },
];

export default function AchievementsSection() {
  return (
    <section className="mt-16 space-y-8">
      <div className="flex flex-col gap-2 text-left md:text-center">
        <p className="section-label text-purple-200/70">Achievements</p>
        <h2 className="text-xl font-semibold tracking-tight text-slate-50 md:text-2xl">
          Highlights and recognitions.
        </h2>
        <p className="max-w-2xl text-sm text-purple-100/80 md:mx-auto">
          A few awards and milestones from collaborating with teams on products, systems, and
          communities.
        </p>
      </div>

      <div className="relative mx-auto max-w-3xl">
        <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-purple-500/60 via-purple-500/20 to-transparent" />

        <div className="space-y-6">
          {achievements.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: 0.06 * index }}
              className={`relative flex gap-4 ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}
            >
              <div className="relative mt-2 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 via-fuchsia-500 to-amber-400 text-[10px] text-white shadow-[0_0_24px_rgba(245,158,11,0.9)]">
                <span>★</span>
                <div className="absolute inset-0 rounded-full border border-amber-300/70" />
              </div>

              <div className="flex-1">
                <div className="glass-panel glow-border relative rounded-2xl border border-purple-500/30 bg-gradient-to-br from-[#1b082d]/95 via-[#12051f] to-[#050012] px-4 py-4 text-left transition-transform duration-300 group-hover:-translate-y-1 md:px-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-purple-200/90">
                    <p className="font-semibold text-slate-50">{item.title}</p>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-amber-300/90">
                      {item.year}
                    </p>
                  </div>
                  <p className="mt-1 text-xs font-medium text-purple-200/90">{item.org}</p>
                  <p className="mt-2 text-xs leading-relaxed text-purple-100/85">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
