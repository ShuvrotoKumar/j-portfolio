"use client";

import { motion } from "framer-motion";

const services = [
  {
    id: 1,
    name: "Product Design",
    description:
      "End-to-end product thinking: research, flows, wireframes, and polished UI for web and mobile.",
  },
  {
    id: 2,
    name: "Front-end Engineering",
    description:
      "Building fast, accessible interfaces with modern stacks like Next.js, TypeScript, and Tailwind.",
  },
  {
    id: 3,
    name: "Design Systems",
    description:
      "Scalable design languages with tokens, components, and documentation that teams actually love to use.",
  },
  {
    id: 4,
    name: "Prototyping & Motion",
    description:
      "High-fidelity prototypes and micro-interactions that bring ideas to life before committing to code.",
  },
  {
    id: 5,
    name: "Consulting & Audits",
    description:
      "UX and UI audits, design reviews, and strategic guidance for teams scaling their product experience.",
  },
  {
    id: 6,
    name: "API-first UX",
    description:
      "Designing interfaces that sit on top of complex APIs, making power features feel simple and intuitive.",
  },
];

export default function ServicesSection() {
  return (
    <section className="mt-16 space-y-8">
      <div className="flex flex-col gap-2 text-left md:text-center">
        <p className="section-label text-purple-200/70">Services</p>
        <h2 className="text-xl font-semibold tracking-tight text-slate-50 md:text-2xl">
          What I help teams ship.
        </h2>
        <p className="max-w-2xl text-sm text-purple-100/80 md:mx-auto">
          A blend of product design and engineering, focused on shipping high-quality experiences
          that feel premium, fast, and considered.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {services.map((service, index) => (
          <motion.article
            key={service.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.05 * index, ease: "easeOut" }}
            className="group relative flex flex-col gap-3 overflow-hidden rounded-2xl border border-purple-500/20 bg-gradient-to-br from-[#130424] via-[#090016] to-[#050012] p-[1px] shadow-[0_0_28px_rgba(88,28,135,0.7)]"
          >
            <div className="relative flex h-full flex-col gap-3 rounded-[1.1rem] bg-[#050012]/95 p-4 pb-5 transition-transform duration-300 group-hover:-translate-y-1">
              <div className="mb-1 flex items-center gap-3">
                <div className="neon-orb flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 via-fuchsia-500 to-sky-500 text-sm text-white shadow-[0_0_20px_#7f5af0]">
                  <span className="mono-separator text-[10px]">★</span>
                </div>
                <h3 className="text-sm font-semibold tracking-tight text-slate-50">
                  {service.name}
                </h3>
              </div>

              <p className="text-xs leading-relaxed text-purple-100/80">
                {service.description}
              </p>

              <div className="pointer-events-none absolute inset-0 rounded-2xl border border-transparent opacity-0 transition-all duration-300 group-hover:border-purple-400/80 group-hover:shadow-[0_0_35px_#7f5af0]" />
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
