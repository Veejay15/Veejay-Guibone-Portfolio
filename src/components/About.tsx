"use client";

import ScrollReveal from "./ScrollReveal";
import { FiBriefcase, FiFolder, FiUsers, FiLayers } from "react-icons/fi";

export default function About() {
  const stats = [
    { number: "10+", label: "Years Experience", icon: <FiBriefcase className="w-5 h-5" /> },
    { number: "50+", label: "Projects Completed", icon: <FiFolder className="w-5 h-5" /> },
    { number: "30+", label: "Happy Clients", icon: <FiUsers className="w-5 h-5" /> },
    { number: "3", label: "Core Specializations", icon: <FiLayers className="w-5 h-5" /> },
  ];

  return (
    <section id="about" className="py-20 bg-[hsl(240,2%,12%)]/35">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[hsl(0,0%,98%)] mb-4">
              About Me
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-[hsl(45,100%,72%)] to-[hsl(45,54%,58%)] rounded mx-auto" />
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <ScrollReveal direction="left">
            <div>
              <p className="text-lg text-[hsl(0,0%,84%)] mb-6 leading-relaxed">
                I&apos;m a skilled professional with over 10 years of experience
                spanning contact centers, web development, SEO management, and
                AI automation. I specialize in building and managing WordPress
                websites, leading SEO strategies as a project manager, and
                designing AI-powered automations that take repetitive work off
                a team&apos;s plate.
              </p>
              <p className="text-lg text-[hsl(0,0%,84%)] mb-6 leading-relaxed">
                I build workflows in Make.com, Zapier, and n8n, connect CRMs and
                business tools through APIs and webhooks, and create AI agents
                that draft, sort, and report, with a person reviewing the work
                that matters.
              </p>
              <p className="text-lg text-[hsl(0,0%,84%)] mb-6 leading-relaxed">
                From my early career in BPO operations at Sutherland Global
                Services to freelancing on platforms like Upwork, I&apos;ve
                developed a versatile skill set that bridges technical development,
                automation, and strategic digital marketing.
              </p>
              <p className="text-lg text-[hsl(0,0%,84%)] leading-relaxed">
                I hold a Bachelor of Science in Information Technology from the
                University of Mindanao and I&apos;m passionate about delivering
                results that help businesses grow online.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, i) => (
              <ScrollReveal key={stat.label} direction="scale" delay={i * 100}>
                <div className="card-glow bg-[hsl(240,2%,13%)] rounded-xl p-6 text-center border border-[hsl(0,0%,22%)] hover:border-[hsl(45,100%,72%)] transition-all duration-400 group">
                  <div className="text-[hsl(45,100%,72%)] mb-3 flex justify-center opacity-60 group-hover:opacity-100 transition-opacity">
                    {stat.icon}
                  </div>
                  <div className="text-3xl font-bold text-[hsl(45,100%,72%)] mb-1">
                    {stat.number}
                  </div>
                  <div className="text-sm text-[hsla(0,0%,84%,0.7)]">{stat.label}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
