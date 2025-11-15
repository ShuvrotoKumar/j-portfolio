"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const testimonials = [
  {
    id: 1,
    name: "Alex Rivera",
    role: "Product Manager",
    company: "Northwind Labs",
    avatar: "/avatar.svg",
    review:
      "Working with this engineer-designer hybrid felt like unlocking a cheat code. They translated messy product ideas into clear flows and shipped pixel-perfect interfaces on time.",
  },
  {
    id: 2,
    name: "Sara Kim",
    role: "Design Lead",
    company: "Aurora Studio",
    avatar: "/avatar.svg",
    review:
      "They bring a rare blend of visual taste, systems thinking, and technical understanding. Our design system wouldn\'t exist in its current form without their leadership.",
  },
  {
    id: 3,
    name: "Jordan Lee",
    role: "Engineering Manager",
    company: "Wavefront",
    avatar: "/avatar.svg",
    review:
      "From a reliability standpoint, they consistently shipped high-quality code, owned outcomes, and raised the bar for front-end craft on the team.",
  },
];

const AUTO_SLIDE_MS = 9000;

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, AUTO_SLIDE_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="mt-16 space-y-8">
      <div className="flex flex-col gap-2 text-left md:text-center">
        <p className="section-label text-purple-200/70">Testimonials</p>
        <h2 className="text-xl font-semibold tracking-tight text-slate-50 md:text-2xl">
          Recommendations from people I\'ve worked with.
        </h2>
      </div>

      <div className="relative mx-auto max-w-3xl">
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {testimonials.map((item) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="min-w-full px-1"
              >
                <div className="relative mx-auto flex max-w-3xl flex-col gap-4 rounded-2xl border border-purple-500/25 bg-[#050012]/90 px-6 py-6 text-left shadow-[0_0_22px_rgba(15,23,42,0.8)] md:px-8 md:py-7">
                  <div className="flex items-center gap-3">
                    <div className="relative h-10 w-10 overflow-hidden rounded-full border border-purple-400/80 bg-[#050012]">
                      <Image
                        src={item.avatar}
                        alt={item.name}
                        width={40}
                        height={40}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-50">{item.name}</p>
                      <p className="text-[11px] text-purple-200/85">
                        {item.role} · {item.company}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-purple-100/90">
                    {item.review}
                  </p>

                  <div className="mt-2 flex gap-0.5 text-xs text-amber-300">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        <div className="mt-4 flex justify-center gap-2">
          {testimonials.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`h-1.5 w-5 rounded-full border border-purple-400/60 transition-all duration-200 ${
                activeIndex === index
                  ? "bg-purple-500 shadow-[0_0_18px_#7f5af0]"
                  : "bg-transparent hover:bg-purple-500/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
