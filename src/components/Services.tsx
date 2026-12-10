"use client";

import Link from "next/link";
import ScrollReveal from "./ScrollReveal";
// icons
import {
  FiLayout, FiTool, FiServer, FiCode, FiSearch, FiFileText, FiLink, FiCpu, FiArrowRight,
} from "react-icons/fi";

const services = [
  {
    title: "Page Design & WordPress Building",
    description:
      "From design to launch. I design modern, conversion-focused page mockups in Figma or as live previews, then build them into pixel-perfect WordPress landing pages, service pages, and full sites using Elementor, Divi, or custom code.",
    icon: <FiLayout className="w-7 h-7" />,
    color: "from-blue-500/20 to-blue-600/5",
    glowColor: "group-hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]",
  },
  {
    title: "WordPress Maintenance",
    description:
      "Keep your site fast, secure, and up to date. I handle plugin updates, security patches, performance monitoring, backups, and bug fixes so you can focus on running your business.",
    icon: <FiTool className="w-7 h-7" />,
    color: "from-emerald-500/20 to-emerald-600/5",
    glowColor: "group-hover:shadow-[0_0_30px_rgba(16,185,129,0.15)]",
  },
  {
    title: "Server & Hosting Migration",
    description:
      "Zero-downtime migration of your WordPress site to a faster, more reliable host. I handle DNS, SSL, database transfers, email configuration, and post-migration testing.",
    icon: <FiServer className="w-7 h-7" />,
    color: "from-violet-500/20 to-violet-600/5",
    glowColor: "group-hover:shadow-[0_0_30px_rgba(139,92,246,0.15)]",
  },
  {
    title: "WordPress from Scratch",
    description:
      "A brand-new WordPress site built from the ground up. Custom theme development, responsive design, SEO-ready architecture, and integrations configured exactly to your specifications.",
    icon: <FiCode className="w-7 h-7" />,
    color: "from-orange-500/20 to-orange-600/5",
    glowColor: "group-hover:shadow-[0_0_30px_rgba(249,115,22,0.15)]",
  },
  {
    title: "Technical SEO Audit",
    description:
      "Deep-dive analysis of your site's technical health. I identify crawl errors, speed bottlenecks, indexing issues, structured data gaps, and deliver an actionable roadmap to fix them.",
    icon: <FiSearch className="w-7 h-7" />,
    color: "from-cyan-500/20 to-cyan-600/5",
    glowColor: "group-hover:shadow-[0_0_30px_rgba(6,182,212,0.15)]",
  },
  {
    title: "On-Page SEO Optimization",
    description:
      "Boost your rankings with optimized title tags, meta descriptions, header structure, internal linking, image alt text, and content enhancements guided by keyword research.",
    icon: <FiFileText className="w-7 h-7" />,
    color: "from-amber-500/20 to-amber-600/5",
    glowColor: "group-hover:shadow-[0_0_30px_rgba(245,158,11,0.15)]",
  },
  {
    title: "Backlink Acquisition",
    description:
      "Build domain authority with quality backlinks. I run outreach campaigns, identify link prospects, guest post opportunities, and develop a sustainable link-building strategy.",
    icon: <FiLink className="w-7 h-7" />,
    color: "from-rose-500/20 to-rose-600/5",
    glowColor: "group-hover:shadow-[0_0_30px_rgba(244,63,94,0.15)]",
  },
  {
    title: "AI & Automation",
    description:
      "Eliminate repetitive work with custom AI-powered tools. From content generators to SEO automation and project management apps, I build solutions that save your team hours every week.",
    icon: <FiCpu className="w-7 h-7" />,
    color: "from-[hsl(45,100%,72%)]/20 to-[hsl(45,54%,58%)]/5",
    glowColor: "group-hover:shadow-[var(--shadow-gold)]",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-[hsl(240,1%,17%)]/35">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[hsl(0,0%,98%)] mb-4">
              Services I Offer
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-[hsl(45,100%,72%)] to-[hsl(45,54%,58%)] rounded mx-auto mb-4" />
            <p className="text-[hsla(0,0%,84%,0.7)] max-w-2xl mx-auto">
              End-to-end solutions for WordPress development, search engine optimization, and AI-powered automation.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <ScrollReveal key={service.title} delay={i * 80}>
              <div className={`card-glow bg-[hsl(240,2%,13%)] rounded-xl p-6 border border-[hsl(0,0%,22%)] hover:border-[hsl(45,100%,72%)]/50 hover:-translate-y-1 transition-all duration-400 group h-full ${service.glowColor}`}>
                {/* Icon with animated glow */}
                <div className={`relative w-14 h-14 rounded-xl flex items-center justify-center mb-5 bg-gradient-to-br ${service.color} border border-[hsl(0,0%,22%)] group-hover:border-[hsl(45,100%,72%)]/40 transition-all duration-300`}>
                  <div className="text-[hsl(45,100%,72%)] group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  {/* Pulse ring on hover */}
                  <div className="absolute inset-0 rounded-xl border-2 border-[hsl(45,100%,72%)]/0 group-hover:border-[hsl(45,100%,72%)]/20 group-hover:scale-125 group-hover:opacity-0 transition-all duration-700" />
                </div>

                <h3 className="text-base font-bold text-[hsl(0,0%,98%)] mb-2 group-hover:text-[hsl(45,100%,72%)] transition-colors">
                  {service.title}
                </h3>
                <p className="text-[hsla(0,0%,84%,0.6)] text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="mt-12 flex flex-wrap justify-center gap-4 text-center">
          <Link href="/process" className="group inline-flex items-center gap-3 rounded-full border border-[hsl(45,100%,72%)]/40 bg-[hsl(240,2%,13%)] px-6 py-3 text-sm font-semibold text-[hsl(0,0%,92%)] transition-all duration-300 hover:border-[hsl(45,100%,72%)] hover:text-[hsl(45,100%,72%)] hover:shadow-[var(--shadow-gold)]">
            See how I take a WordPress site from mockup to live
            <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <Link href="/seo-process" className="group inline-flex items-center gap-3 rounded-full border border-[hsl(45,100%,72%)]/40 bg-[hsl(240,2%,13%)] px-6 py-3 text-sm font-semibold text-[hsl(0,0%,92%)] transition-all duration-300 hover:border-[hsl(45,100%,72%)] hover:text-[hsl(45,100%,72%)] hover:shadow-[var(--shadow-gold)]">
            See how I grow rankings, step by step
            <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
