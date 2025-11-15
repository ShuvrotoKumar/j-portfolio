export default function ContactSection() {
  return (
    <footer className="mt-20 border-t border-purple-500/20 pt-10 pb-8 text-center text-xs text-purple-200/80">
      <p className="text-[11px] uppercase tracking-[0.26em] text-purple-300/80">
        Contact
      </p>
      <p className="mt-3 text-sm text-purple-100/80">
        I&apos;m always open to discussing new projects, product ideas, or opportunities.
      </p>
      <div className="mt-5 inline-flex flex-col items-center gap-2">
        <div className="h-px w-24 bg-gradient-to-r from-transparent via-purple-400 to-transparent shadow-[0_0_18px_#7f5af0]" />
        <div className="flex gap-6 text-[12px] text-purple-100/90">
          <a href="https://github.com" className="hover:text-white" target="_blank">
            GitHub
          </a>
          <a href="https://linkedin.com" className="hover:text-white" target="_blank">
            LinkedIn
          </a>
          <a href="mailto:hello@example.com" className="hover:text-white">
            Email
          </a>
        </div>
      </div>
      <p className="mt-6 text-[11px] text-purple-300/70">
        Let&apos;s build something amazing.
      </p>
    </footer>
  );
}
