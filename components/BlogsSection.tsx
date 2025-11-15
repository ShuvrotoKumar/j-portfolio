"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const blogs = [
  {
    id: 1,
    title: "Designing Dark Mode Interfaces that Don\'t Feel Heavy",
    summary:
      "How to balance contrast, color, and depth to create interfaces that feel calm, legible, and premium in dark mode.",
    category: "Design",
    readingTime: "7 min read",
    cover: "/project-1.svg",
  },
  {
    id: 2,
    title: "Bridging Design Systems and Front-end Architecture",
    summary:
      "Lessons from building design systems that map cleanly to component libraries and real-world engineering constraints.",
    category: "Systems",
    readingTime: "9 min read",
    cover: "/project-2.svg",
  },
  {
    id: 3,
    title: "Micro-interactions that Make Products Feel Alive",
    summary:
      "A practical guide to using motion, feedback, and nuance to create interfaces that feel responsive without being distracting.",
    category: "Motion",
    readingTime: "6 min read",
    cover: "/project-1.svg",
  },
];

export default function BlogsSection() {
  return (
    <section className="mt-16 space-y-8">
      <div className="flex flex-col gap-2 text-left md:text-center">
        <p className="section-label text-purple-200/70">Articles</p>
        <h2 className="text-xl font-semibold tracking-tight text-slate-50 md:text-2xl">
          Writing about design and engineering.
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {blogs.map((post, index) => (
          <motion.article
            key={post.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.05 * index }}
            className="group overflow-hidden rounded-2xl border border-purple-500/25 bg-gradient-to-b from-[#140424] via-[#080015] to-[#050012] shadow-[0_0_28px_rgba(88,28,135,0.7)] transition-transform duration-300 hover:-translate-y-1"
          >
            <div className="relative h-32 w-full overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-[#1e0b3d] via-transparent to-transparent opacity-70" />
              <Image
                src={post.cover}
                alt={post.title}
                width={640}
                height={320}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="flex flex-col gap-3 px-4 pb-4 pt-3">
              <div className="flex items-center justify-between text-[11px] text-purple-200/85">
                <span className="rounded-full bg-purple-500/15 px-2 py-1 uppercase tracking-[0.16em]">
                  {post.category}
                </span>
                <span>{post.readingTime}</span>
              </div>

              <h3 className="line-clamp-2 text-sm font-semibold tracking-tight text-slate-50">
                {post.title}
              </h3>
              <p className="line-clamp-3 text-xs leading-relaxed text-purple-100/85">
                {post.summary}
              </p>

              <button
                type="button"
                className="mt-1 inline-flex w-max items-center gap-1 text-[11px] font-medium uppercase tracking-[0.18em] text-purple-200/90 transition-colors duration-200 hover:text-purple-50"
              >
                Read More
              </button>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
