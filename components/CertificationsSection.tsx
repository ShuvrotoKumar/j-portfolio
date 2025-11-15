"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const certs = [
  {
    id: 1,
    provider: "Coursera",
    logo: "/file.svg",
    title: "Meta Front-End Developer Professional Certificate",
    date: "2024",
    reference: "ID: META-FE-1234",
  },
  {
    id: 2,
    provider: "Udemy",
    logo: "/file.svg",
    title: "Advanced Next.js & Performance Optimization",
    date: "2023",
    reference: "ID: NEXT-ADV-5678",
  },
  {
    id: 3,
    provider: "Google",
    logo: "/file.svg",
    title: "UX Design Foundations",
    date: "2022",
    reference: "ID: UX-GOOG-9012",
  },
];

export default function CertificationsSection() {
  return (
    <section className="mt-16 space-y-8">
      <div className="flex flex-col gap-2 text-left md:text-center">
        <p className="section-label text-purple-200/70">Certifications &amp; Courses</p>
        <h2 className="text-xl font-semibold tracking-tight text-slate-50 md:text-2xl">
          Continuous learning, captured.
        </h2>
      </div>

      <div className="relative mx-auto max-w-3xl">
        <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-purple-500/60 via-purple-500/20 to-transparent md:left-1/2" />

        <div className="space-y-6">
          {certs.map((cert, index) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.06 * index }}
              className={`relative flex gap-4 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} flex-col`}
            >
              <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-purple-500 via-fuchsia-500 to-sky-500 shadow-[0_0_20px_#7f5af0]">
                <Image src={cert.logo} alt={cert.provider} width={20} height={20} className="h-4 w-4" />
              </div>

              <div className="flex-1 rounded-2xl border border-purple-500/25 bg-gradient-to-r from-[#140424]/95 via-[#0a0116] to-[#050012] p-4 shadow-[0_0_26px_rgba(88,28,135,0.7)] transition-transform duration-300 hover:-translate-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-purple-100/90">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-purple-300/90">
                      {cert.provider}
                    </p>
                    <p className="text-sm font-semibold text-slate-50">{cert.title}</p>
                  </div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-purple-200/80">
                    {cert.date}
                  </p>
                </div>
                <p className="mt-2 text-[11px] text-purple-200/85">{cert.reference}</p>

                <div className="mt-3 flex justify-end">
                  <button
                    type="button"
                    className="rounded-full border border-purple-400/70 bg-purple-500/10 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-purple-100/90 transition-all duration-200 hover:bg-purple-500/20 hover:shadow-[0_0_18px_#7f5af0]"
                  >
                    Download Certification
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
