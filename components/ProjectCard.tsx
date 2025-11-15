"use client";

import Image from "next/image";
import { motion } from "framer-motion";

type ProjectCardProps = {
  title: string;
  label: string;
  description: string;
  tech: string[];
  image: string;
  reversed?: boolean;
};

export default function ProjectCard({
  title,
  label,
  description,
  tech,
  image,
  reversed,
}: ProjectCardProps) {
  const content = (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="relative flex flex-1 items-stretch"
    >
      <div className="relative flex w-full flex-col rounded-2xl bg-gradient-to-r from-[#120622] via-[#21103a] to-transparent p-[1px] shadow-[0_0_40px_rgba(24,16,48,0.95)]">
        <div className="relative flex h-full w-full flex-col gap-3 rounded-2xl bg-gradient-to-r from-[#261043]/95 via-[#2f144f]/90 to-purple-900/10 px-6 py-7 text-left backdrop-blur-xl md:px-8 md:py-8">
          <span className="section-label mb-1 text-[10px] text-purple-200/70">
            {label}
          </span>
          <h3 className="text-xl font-semibold tracking-tight text-slate-50">
            {title}
          </h3>
          <p className="mt-1 max-w-md text-sm leading-relaxed text-purple-100/85">
            {description}
          </p>

          <div className="mt-4 flex flex-wrap gap-2 text-[11px] text-purple-100/80">
            {tech.map((item) => (
              <span
                key={item}
                className="rounded-full border border-purple-500/40 bg-purple-500/15 px-3 py-1 text-[10px] uppercase tracking-[0.16em]"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="mt-5 flex items-center gap-3 text-xs text-purple-200/80">
            <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-purple-500/40 text-[10px]">
              ✶
            </span>
            <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-purple-500/30 text-[10px]">
              ✶
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );

  const mockup = (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: 0.1 }}
      className="relative flex flex-1 items-center justify-center"
    >
      <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-purple-500/40 via-fuchsia-500/35 to-sky-500/45 opacity-80 blur-3xl" />
      <div className="relative overflow-hidden rounded-2xl border border-purple-200/40 bg-[#150322] shadow-[0_0_45px_#7f5af0] transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_0_60px_#7f5af0]">
        <Image src={image} alt={title} width={560} height={360} className="block" />
      </div>
    </motion.div>
  );

  return (
    <section
      className={`relative flex flex-col gap-8 py-10 transition-transform duration-300 hover:-translate-y-1 md:flex-row md:items-stretch ${
        reversed ? "md:flex-row-reverse" : ""
      }`}
    >
      {content}
      {mockup}
    </section>
  );
}
