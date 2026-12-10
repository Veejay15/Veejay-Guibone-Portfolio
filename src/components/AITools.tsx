"use client";

import { useState } from "react";
import { FiExternalLink, FiCpu, FiGlobe, FiEdit3, FiCheckSquare, FiLink, FiBookOpen, FiNavigation, FiCode, FiMessageCircle, FiArrowRight } from "react-icons/fi";
import { SiOpenai } from "react-icons/si";
import FadeIn from "./FadeIn";
import { useScrollReveal } from "@/hooks/useScrollReveal";

interface Project {
  title: string;
  description: string;
  url: string;
  icon: React.ReactNode;
  tags: string[];
  badge: string;
  previewOnly?: boolean;
}

const projects: Project[] = [
  {
    title: "SEO Page Generator",
    description:
      "AI-powered tool that generates publish-ready SEO service pages in minutes. Uses Claude AI to produce optimized content with 13 sections, schema markup, and CTAs.",
    url: "https://makarios-content-service-page.vercel.app/",
    icon: <FiEdit3 className="w-7 h-7" />,
    tags: ["Claude AI", "SEO", "Content Generation", "Next.js"],
    badge: "AI-Powered",
  },
  {
    title: "Project Manager",
    description:
      "Custom task management app for Makarios Marketing. Track clients, assign tasks, monitor progress with dashboards, and import/export via CSV.",
    url: "https://project-manager-xi-livid.vercel.app/",
    icon: <FiCheckSquare className="w-7 h-7" />,
    tags: ["React", "Task Management", "Dashboard", "CSV Export"],
    badge: "Productivity",
  },
  {
    title: "Blog Generator",
    description:
      "AI-powered blog content generator that creates SEO-optimized articles. Streamlines content creation for digital marketing teams.",
    url: "https://blog-generator-qqqi.onrender.com/",
    icon: <SiOpenai className="w-7 h-7" />,
    tags: ["AI", "Blog Writing", "SEO", "Automation"],
    badge: "AI-Powered",
  },
  {
    title: "Backlink Generator",
    description:
      "Automated backlink opportunity finder and generator for SEO campaigns. Identifies and creates quality backlink prospects.",
    url: "",
    icon: <FiLink className="w-7 h-7" />,
    tags: ["SEO", "Backlinks", "Automation", "Python"],
    badge: "SEO Tool",
    previewOnly: true,
  },
  {
    title: "Korean Name Generator",
    description:
      "Generate authentic Korean names by gender and theme. Displays hangul, romanization, meanings, and supports clipboard copy.",
    url: "https://korean-name-generator-deploy.vercel.app/",
    icon: <FiGlobe className="w-7 h-7" />,
    tags: ["Supabase", "Next.js", "Korean", "Database"],
    badge: "Web App",
  },
  {
    title: "Korean Age Calculator",
    description:
      "Calculate ages using the Korean age system. Supports birth year and current age methods with social sharing features.",
    url: "https://korean-age-calculator.vercel.app/",
    icon: <FiCpu className="w-7 h-7" />,
    tags: ["React", "Calculator", "Korean Culture"],
    badge: "Web App",
  },
  {
    title: "Korean Flashcards",
    description:
      "Interactive flashcard app for learning Korean language. Study vocabulary with spaced repetition and progress tracking.",
    url: "https://flashcard-khaki-tau.vercel.app/",
    icon: <FiBookOpen className="w-7 h-7" />,
    tags: ["Education", "React", "Flashcards", "Korean"],
    badge: "Education",
  },
  {
    title: "Renn Driver",
    description:
      "Custom web application built for streamlined navigation and driving-related functionality.",
    url: "https://renndriver.com/",
    icon: <FiNavigation className="w-7 h-7" />,
    tags: ["React", "Vercel", "Web App"],
    badge: "Web App",
  },
];

function ProjectCard({ project }: { project: Project; index: number }) {
  const [hovered, setHovered] = useState(false);
  const { ref, isVisible } = useScrollReveal(0);

  const content = (
    <>
      {/* Preview area */}
      <div ref={ref} className="h-44 bg-gradient-to-br from-[hsl(240,2%,12%)] to-[hsl(0,0%,22%)] relative overflow-hidden">
        {/* Lazy-loaded iframe preview */}
        {isVisible && project.url && (
          <div className="absolute inset-0 opacity-30 group-hover:opacity-60 transition-opacity duration-500 pointer-events-none">
            <iframe
              src={project.url}
              title={project.title}
              className="w-[200%] h-[200%] origin-top-left scale-50 border-0"
              loading="lazy"
              sandbox="allow-scripts allow-same-origin"
              tabIndex={-1}
            />
          </div>
        )}

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[hsl(240,2%,13%)] via-transparent to-transparent" />

        {/* Badge */}
        <div className="absolute top-3 right-3 z-10">
          <span className="text-xs font-medium bg-[hsl(45,100%,72%)]/15 text-[hsl(45,100%,72%)] px-2.5 py-1 rounded-full border border-[hsl(45,100%,72%)]/25">
            {project.badge}
          </span>
        </div>

        {/* Center icon / hover action */}
        <div className="absolute inset-0 flex items-center justify-center">
          {!project.previewOnly && hovered ? (
            <div className="bg-[hsl(45,100%,72%)] text-[hsl(240,2%,12%)] px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 shadow-[var(--shadow-gold-lg)] transition-all duration-300">
              Visit Live Site <FiExternalLink className="w-4 h-4" />
            </div>
          ) : (
            <div className="w-16 h-16 bg-[hsl(0,0%,22%)]/80 rounded-xl flex items-center justify-center text-[hsl(45,100%,72%)] border border-[hsl(0,0%,22%)] transition-all duration-300">
              {project.icon}
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-lg font-bold text-[hsl(0,0%,98%)] mb-2 group-hover:text-[hsl(45,100%,72%)] transition-colors flex items-center gap-2">
          {project.title}
          {!project.previewOnly && (
            <FiExternalLink className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
          )}
        </h3>
        <p className="text-sm text-[hsla(0,0%,84%,0.7)] mb-4 leading-relaxed">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs bg-[hsl(0,0%,22%)]/50 text-[hsl(0,0%,84%)] px-2.5 py-1 rounded border border-[hsl(0,0%,22%)] group-hover:border-[hsl(45,100%,72%)]/20 transition-colors"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </>
  );

  const cardClass = "card-glow group block bg-[hsl(240,2%,13%)] rounded-xl overflow-hidden border border-[hsl(0,0%,22%)] hover:border-[hsl(45,100%,72%)] transition-all duration-400";

  if (project.previewOnly) {
    return <div className={cardClass}>{content}</div>;
  }

  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className={cardClass}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {content}
    </a>
  );
}

export default function AITools() {
  return (
    <section id="projects" className="py-20 bg-[hsl(240,1%,17%)]/35">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 bg-[hsl(45,100%,72%)]/10 text-[hsl(45,100%,72%)] px-4 py-1.5 rounded-full text-sm font-medium mb-4 border border-[hsl(45,100%,72%)]/20">
            <FiCpu className="w-4 h-4" />
            Custom Built Projects
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[hsl(0,0%,98%)] mb-4">
            AI Tools & Web Apps
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-[hsl(45,100%,72%)] to-[hsl(45,54%,58%)] rounded mx-auto mb-4" />
          <p className="text-[hsla(0,0%,84%,0.7)] max-w-2xl mx-auto">
            Custom-built tools and applications leveraging AI, automation, and modern web technologies
            to solve real business problems.
          </p>
        </div>

        {/* Built by me + CTA banner */}
        <div className="mb-12 bg-gradient-to-r from-[hsl(45,100%,72%)]/5 via-[hsl(45,100%,72%)]/10 to-[hsl(45,100%,72%)]/5 border border-[hsl(45,100%,72%)]/20 rounded-xl p-8">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="flex-1 text-center md:text-left">
              <div className="flex items-center gap-2 mb-3 justify-center md:justify-start">
                <FiCode className="w-5 h-5 text-[hsl(45,100%,72%)]" />
                <span className="text-[hsl(45,100%,72%)] font-bold text-lg">Designed & Built by Me</span>
              </div>
              <p className="text-[hsla(0,0%,84%,0.7)] text-sm mb-3">
                Every tool below was personally conceived, designed, and developed from scratch,
                from idea to deployment.
              </p>
              <p className="text-[hsl(0,0%,84%)] text-sm font-medium">
                Want to automate your team&apos;s manual workflows? I can build custom AI-powered tools
                tailored to your business needs.
              </p>
            </div>
            <div className="flex-shrink-0">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 bg-gradient-to-r from-[hsl(45,100%,72%)] to-[hsl(45,54%,58%)] text-[hsl(240,2%,12%)] px-6 py-3 rounded-lg font-bold hover:shadow-[var(--shadow-gold-lg)] transition-all duration-300 hover:scale-105 active:scale-95"
              >
                <FiMessageCircle className="w-4 h-4" />
                Let&apos;s Automate Your Workflow
                <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <FadeIn key={project.title} delay={i * 80}>
              <ProjectCard project={project} index={i} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
