"use client";

import { motion } from "framer-motion";

const toolCategories = [
  {
    id: "design",
    label: "Design Tools",
    tools: [
      { name: "Figma", short: "Fg" },
      { name: "Adobe XD", short: "Xd" },
      { name: "FigJam", short: "Fj" },
      { name: "Illustrator", short: "Ai" },
    ],
  },
  {
    id: "dev",
    label: "Development Tools",
    tools: [
      { name: "VS Code", short: "VS" },
      { name: "Git", short: "Gt" },
      { name: "Chrome DevTools", short: "Ch" },
      { name: "Postman", short: "Pm" },
    ],
  },
  {
    id: "productivity",
    label: "Productivity Tools",
    tools: [
      { name: "Notion", short: "Nt" },
      { name: "Linear", short: "Ln" },
      { name: "Slack", short: "Sl" },
      { name: "Raycast", short: "Rc" },
    ],
  },
];

export default function ToolsSection() {
  return (
    <section className="mt-16 space-y-10">
      <div className="flex flex-col gap-2 text-left md:text-center">
        <p className="section-label text-purple-200/70">Tools &amp; Software</p>
        <h2 className="text-xl font-semibold tracking-tight text-slate-50 md:text-2xl">
          The stack I use every day.
        </h2>
        <p className="max-w-2xl text-sm text-purple-100/80 md:mx-auto">
          A collection of design, development, and productivity tools that power my workflow.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {toolCategories.map((group, groupIndex) => (
          <motion.div
            key={group.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.05 * groupIndex }}
            className="relative flex flex-col gap-4 rounded-2xl border border-purple-500/25 bg-gradient-to-b from-[#140424] via-[#080015] to-[#050012] p-4 shadow-[0_0_26px_rgba(88,28,135,0.7)] transition-transform duration-300 hover:-translate-y-1"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-purple-200/80">
              {group.label}
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              {group.tools.map((tool, index) => (
                <motion.div
                  key={tool.name}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -4, scale: 1.08 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.35, delay: 0.03 * index, ease: "easeOut" }}
                  className="group flex flex-col items-center gap-2"
                >
                  <div className="relative flex h-12 w-12 items-center justify-center">
                    <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-purple-500/40 via-fuchsia-500/35 to-sky-500/40 opacity-75 blur-lg" />
                    <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#050012] text-[10px] font-semibold uppercase tracking-[0.16em] text-purple-50 shadow-[0_0_20px_#7f5af0] transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-3">
                      {tool.short}
                    </div>
                  </div>
                  <p className="text-[11px] text-purple-100/85">{tool.name}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
