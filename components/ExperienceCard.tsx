import { ReactNode } from "react";

type ExperienceCardProps = {
  title: string;
  description: string;
  highlighted?: boolean;
  icon?: ReactNode;
};

export default function ExperienceCard({
  title,
  description,
  highlighted,
  icon,
}: ExperienceCardProps) {
  return (
    <article
      className={`group relative flex cursor-pointer flex-col gap-3 rounded-2xl border border-purple-500/20 bg-gradient-to-br from-purple-500/10 via-purple-700/5 to-fuchsia-700/10 px-4 py-4 text-left shadow-[0_0_18px_rgba(88,28,135,0.35)] transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_0_25px_#7f5af0] md:px-5 md:py-5 ${
        highlighted
          ? "border-purple-400/70 bg-gradient-to-br from-[#6A0DAD]/50 via-[#7f5af0]/40 to-[#2E0A47]/60"
          : ""
      }`}
    >
      <div className="flex items-start gap-3">
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 via-fuchsia-500 to-sky-500 text-xs text-white shadow-[0_0_20px_rgba(168,85,247,0.7)] transition-transform duration-300 group-hover:scale-105 ${
            highlighted ? "animate-pulse-orbit" : ""
          }`}
        >
          {icon ?? <span className="mono-separator text-[10px]">EXP</span>}
        </div>
        <div className="flex flex-1 flex-col gap-1">
          <h3 className="text-sm font-semibold tracking-tight text-slate-50">
            {title}
          </h3>
          <p className="text-xs leading-relaxed text-purple-100/80">
            {description}
          </p>
        </div>
      </div>
    </article>
  );
}
