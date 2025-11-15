"use client";

import { motion } from "framer-motion";

const techRow = [
  // top row
  { key: "figma", label: "F", text: "Figma", bg: "from-[#F24E1E] via-[#A259FF] to-[#1ABCFE]" },
  { key: "react", label: "", text: "React", bg: "from-[#00D8FF] via-[#1B1F3B] to-[#00B9F1]" },
  { key: "css", label: "CSS", text: "CSS", bg: "from-[#264DE4] via-[#2965F1] to-[#1E3A8A]" },
  { key: "node", label: "n", text: "Node", bg: "from-[#3C873A] via-[#166534] to-[#052E16]" },
  { key: "redux", label: "", text: "Redux", bg: "from-[#764ABC] via-[#4C1D95] to-[#1E1B4B]" },
  { key: "js", label: "JS", text: "JavaScript", bg: "from-[#F7DF1E] via-[#FACC15] to-[#92400E]" },
  { key: "html", label: "HTML", text: "HTML", bg: "from-[#E34F26] via-[#EA580C] to-[#7C2D12]" },
  // bottom row
  { key: "xd", label: "Xd", text: "Adobe XD", bg: "from-[#FF61F6] via-[#9D174D] to-[#4A044E]" },
  { key: "next", label: "N", text: "Next.js", bg: "from-[#111827] via-[#020617] to-[#0F172A]" },
  { key: "vue", label: "V", text: "Vue", bg: "from-[#42B883] via-[#15803D] to-[#064E3B]" },
  { key: "ai", label: "Ai", text: "Illustrator", bg: "from-[#FF9A00] via-[#C2410C] to-[#7C2D12]" },
  { key: "figjam", label: "", text: "FigJam", bg: "from-[#A855F7] via-[#7C3AED] to-[#4C1D95]" },
  { key: "a11y", label: "", text: "Accessible", bg: "from-[#22C55E] via-[#15803D] to-[#052E16]" },
];

export default function TechStack() {
  return (
    <section className="relative flex flex-col items-center py-24">
      <div className="pointer-events-none blur-orb blur-orb--center -z-10 translate-y-10" />

      <div className="flex flex-col items-center gap-2 text-center">
        <p className="text-sm font-medium text-purple-100/90">
          I&apos;m currently looking to join a{' '}
          <span className="text-purple-300 underline decoration-purple-400/70 underline-offset-4">
            cross-functional
          </span>{' '}
          team
        </p>
        <p className="max-w-xl text-xs text-purple-200/80">
          that values improving people&apos;s lives through accessible design.
        </p>
      </div>

      {/* Tech icon rows */}
      <div className="mt-8 flex flex-col items-center justify-center gap-3">
        {[techRow.slice(0, 7), techRow.slice(7)].map((row, rowIndex) => (
          <div
            key={rowIndex}
            className="flex items-center justify-center gap-3 rounded-full bg-[#130724]/70 px-4 py-2 shadow-[0_0_30px_rgba(88,28,135,0.7)]"
          >
            {row.map((icon, index) => (
              <motion.div
                key={icon.key}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4, scale: 1.08 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: 0.04 * (rowIndex * 7 + index), ease: "easeOut" }}
                className={`flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br ${icon.bg} text-[9px] font-medium text-white shadow-[0_0_18px_rgba(168,85,247,0.9)]`}
              >
                <span className="mono-separator text-[8px] uppercase tracking-[0.14em]">
                  {icon.label}
                </span>
              </motion.div>
            ))}
          </div>
        ))}
      </div>

      {/* Connecting lines */}
      <div className="relative mt-10 flex w-full max-w-xl justify-center">
        <svg
          className="h-24 w-full max-w-lg text-purple-500/40"
          viewBox="0 0 400 120"
          aria-hidden="true"
        >
          <path
            d="M40 10 C 200 80 200 80 200 110"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.6"
            strokeLinecap="round"
          />
          <path
            d="M80 10 C 220 80 220 80 200 110"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.6"
            strokeLinecap="round"
          />
          <path
            d="M320 10 C 180 80 180 80 200 110"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.6"
            strokeLinecap="round"
          />
          <path
            d="M360 10 C 200 80 200 80 200 110"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.6"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Central glowing orb with orbital rings */}
      <div className="relative mt-2 flex h-72 w-full max-w-2xl items-center justify-center">
        <div className="absolute inset-x-10 bottom-16 h-32 rounded-full bg-gradient-to-r from-purple-500/10 via-fuchsia-500/20 to-purple-500/10 blur-3xl" />

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="neon-orb animate-pulse-soft relative flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-b from-[#7f5af0] via-[#6A0DAD] to-[#2E0A47] shadow-[0_0_45px_#7f5af0]"
        >
          <span className="mono-separator text-4xl text-white">⌛</span>
        </motion.div>

        {/* Orbital rings */}
        <div className="pointer-events-none absolute inset-x-0 bottom-10 flex items-center justify-center">
          <svg
            className="h-40 w-full max-w-2xl text-purple-500/30"
            viewBox="0 0 600 220"
            aria-hidden="true"
          >
            <ellipse
              cx="300"
              cy="160"
              rx="210"
              ry="40"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.6"
            />
            <ellipse
              cx="300"
              cy="170"
              rx="250"
              ry="48"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
            />
            <ellipse
              cx="300"
              cy="182"
              rx="290"
              ry="56"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.4"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
