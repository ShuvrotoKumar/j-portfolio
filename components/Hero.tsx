// Hero component code placeholder; will be updated with full layout shortly.
"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative flex flex-col gap-10 pb-16 pt-20 md:flex-row md:items-center">
      <div className="pointer-events-none blur-orb blur-orb--hero -left-24 -top-10" />

      <div className="relative flex flex-col items-center gap-6 md:items-start md:gap-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex items-center gap-3 text-xs text-purple-200/70"
        >
          {/* <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-purple-500/20 text-[10px] font-medium uppercase tracking-[0.18em] text-purple-300">
            dev
          </span>
          <span className="mono-separator text-[11px] uppercase text-purple-200/60">
            / portfolio · v1.0
          </span> */}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.1 }}
          className="relative flex flex-col items-center gap-6 md:flex-row md:items-center md:gap-10"
        >
          <div className="flex max-w-xl flex-col items-center gap-3 text-center md:items-start md:text-left">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-purple-200/70">
              Judges a book by its cover
            </p>
            <h1 className="text-balance text-3xl font-semibold leading-tight tracking-tight text-slate-50 md:text-4xl">
              I&apos;m a Software Engineer.
            </h1>
            <p className="max-w-lg text-sm leading-relaxed text-purple-100/80 md:text-[15px]">
              A self-taught UI/UX designer, front-end engineer, and visual developer with 3+ years of experience. I craft delightful digital products that create a seamless bridge between user needs and business goals.
            </p>
            <div className="mt-4 flex items-center gap-4 text-[11px] text-purple-200/80">
              <a
                href="#contact"
                className="rounded-full bg-gradient-to-r from-[#7f5af0] via-[#a855f7] to-[#ec4899] px-5 py-2 text-[11px] font-medium tracking-[0.22em] text-white shadow-[0_0_22px_#7f5af0] transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_32px_#7f5af0]"
              >
                HIRE ME
              </a>
            </div>
          </div>

          <motion.div
            initial={{ y: 0, scale: 1, rotate: 0 }}
            whileHover={{ y: -6, scale: 1.04, rotate: -1 }}
            transition={{ type: "spring", stiffness: 140, damping: 12 }}
            className="relative flex items-center justify-center md:ml-10 md:justify-end md:flex-1"
          >
            <div className="absolute -inset-1 rounded-[2rem] bg-gradient-to-tr from-[#6A0DAD] via-[#7f5af0] to-[#2E0A47] opacity-75 blur-xl" />
            <div className="neon-orb relative h-36 w-36 overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#1b082d] via-[#221144] to-[#140421] p-[3px] shadow-[0_0_32px_#7f5af0] md:h-40 md:w-40">
              <div className="flex h-full w-full items-center justify-center rounded-[1.65rem] bg-[#0b0211]">
                <Image
                  src="/avatar.svg"
                  alt="Avatar"
                  width={144}
                  height={144}
                  className="animate-float-soft object-contain"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
