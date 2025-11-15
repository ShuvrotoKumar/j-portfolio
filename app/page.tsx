import Hero from "../components/Hero";
import ExperienceCard from "../components/ExperienceCard";
import TechStack from "../components/TechStack";
import ProjectCard from "../components/ProjectCard";
import ServicesSection from "../components/ServicesSection";
import CaseStudiesSection from "../components/CaseStudiesSection";
import ProjectsGallery from "../components/ProjectsGallery";
import ToolsSection from "../components/ToolsSection";
import AchievementsSection from "../components/AchievementsSection";
import TestimonialsSection from "../components/TestimonialsSection";
import CertificationsSection from "../components/CertificationsSection";
import BlogsSection from "../components/BlogsSection";
import ContactSection from "../components/ContactSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#1c0730_0,_#060012_45%,_#05000d_100%)] text-slate-50">
      <header className="sticky top-0 z-20 border-b border-purple-500/20 bg-[#060012]/70 backdrop-blur-xl">
        <nav className="relative mx-auto flex max-w-5xl items-center px-6 py-3">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 via-fuchsia-500 to-sky-500 text-xs text-white shadow-[0_0_18px_#7f5af0]">
              <span className="mono-separator text-[10px]">J</span>
            </div>
            <span className="text-xs uppercase tracking-[0.28em] text-purple-200/80">
              portfolio
            </span>
          </div>
          {/* Centered nav links pill */}
          <div className="pointer-events-auto absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 text-[13px] text-purple-100/80 md:flex">
            <div className="relative flex flex-col items-center gap-1 rounded-full border border-purple-500/20 bg-[#050016]/80 px-5 py-1.5 text-[11px] text-purple-100/80 shadow-[0_0_18px_rgba(15,23,42,0.7)]">
              <div className="flex flex-wrap items-center justify-center gap-4">
                <a href="#home" className="relative flex items-center gap-1">
                  <span className="transition-colors duration-200 hover:text-white">Home</span>
                </a>
                <a href="#about" className="relative flex items-center gap-1">
                  <span className="transition-colors duration-200 hover:text-white">About</span>
                </a>
                <a href="#lab" className="relative flex items-center gap-1">
                  <span className="transition-colors duration-200 hover:text-white">Lab</span>
                </a>
                <a href="#services" className="relative flex items-center gap-1">
                  <span className="transition-colors duration-200 hover:text-white">Services</span>
                </a>
                <a href="#case-studies" className="relative flex items-center gap-1">
                  <span className="transition-colors duration-200 hover:text-white">Cases</span>
                </a>
                <a href="#projects" className="relative flex items-center gap-1">
                  <span className="transition-colors duration-200 hover:text-white">Projects</span>
                </a>
                <a href="#tools" className="relative flex items-center gap-1">
                  <span className="transition-colors duration-200 hover:text-white">Tools</span>
                </a>
                <a href="#achievements" className="relative flex items-center gap-1">
                  <span className="transition-colors duration-200 hover:text-white">Awards</span>
                </a>
                <a href="#testimonials" className="relative flex items-center gap-1">
                  <span className="transition-colors duration-200 hover:text-white">Testimonials</span>
                </a>
              </div>

              <div className="flex items-center justify-center gap-4">
                <a href="#certifications" className="relative flex items-center gap-1">
                  <span className="transition-colors duration-200 hover:text-white">Certs</span>
                </a>
                <a href="#articles" className="relative flex items-center gap-1">
                  <span className="transition-colors duration-200 hover:text-white">Articles</span>
                </a>
              </div>

              <span className="pointer-events-none absolute inset-x-4 bottom-0 h-[2px] rounded-full bg-gradient-to-r from-transparent via-purple-400 to-transparent" />
            </div>
          </div>

          {/* Right-side CTA */}
          <div className="ml-auto flex items-center text-[13px] text-purple-100/80">
            <a
              href="#contact"
              className="rounded-full bg-gradient-to-r from-[#7f5af0] via-[#a855f7] to-[#ec4899] px-4 py-1.5 text-xs font-medium tracking-[0.18em] text-white shadow-[0_0_22px_#7f5af0] transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_32px_#7f5af0]"
            >
              HIRE ME
            </a>
          </div>
        </nav>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col px-6 pb-20">
        <section id="home">
          <Hero />
        </section>

        <section id="about" className="mt-4">
          <h2 className="section-label mb-5 text-purple-200/60">Work Experience</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <ExperienceCard
              title="CSE On the Mobile"
              description="Designing, prototyping, and polishing mobile-first interfaces for complex B2B applications."
              highlighted
            />
            <ExperienceCard
              title="CSE On the Mobile"
              description="Collaborated with cross-functional teams to ship production-grade features on tight timelines."
            />
            <ExperienceCard
              title="CSE On the Mobile"
              description="Built reusable component libraries and micro-interactions to keep experiences consistent."
            />
            <ExperienceCard
              title="CSE On the Mobile"
              description="Led visual direction for several 0 → 1 products across web and mobile."
            />
          </div>
        </section>

        <TechStack />

        <section id="lab" className="mt-2">
          <ProjectCard
            label="Side Project"
            title="Example Project"
            description="A concept for a modern trading dashboard, focusing on readability, hierarchy, and a cohesive visual system. Crafted to highlight subtle motion and glassmorphism details."
            tech={["Next.js", "TypeScript", "Tailwind", "Framer Motion"]}
            image="/project-1.svg"
          />
          <ProjectCard
            label="Client Work"
            title="Example Project"
            description="An exploratory prototyping project for a data-dense platform, emphasizing clean layouts, typography, and interactions that never get in the way of the content."
            tech={["React", "Design Systems", "UX Writing"]}
            image="/project-2.svg"
            reversed
          />
        </section>

        <section id="services">
          <ServicesSection />
        </section>

        <section id="case-studies">
          <CaseStudiesSection />
        </section>

        <section id="projects">
          <ProjectsGallery />
        </section>

        <section id="tools">
          <ToolsSection />
        </section>

        <section id="achievements">
          <AchievementsSection />
        </section>

        <section id="testimonials">
          <TestimonialsSection />
        </section>

        <section id="certifications">
          <CertificationsSection />
        </section>

        <section id="articles">
          <BlogsSection />
        </section>

        <section id="contact">
          <ContactSection />
        </section>
      </main>
    </div>
  );
}
