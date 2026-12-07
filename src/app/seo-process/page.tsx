import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FiArrowDown, FiArrowRight, FiExternalLink, FiMail } from "react-icons/fi";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import RoadmapMap from "@/components/process/RoadmapMap";
import StepDetails from "@/components/process/StepDetails";
import ProcessSwitcher from "@/components/process/ProcessSwitcher";
import { seoPhases as phases, seoSteps as steps } from "@/components/process/seoData";

export const metadata: Metadata = {
  title: "My SEO Process: From Audit to Rankings | Veejay Guibone",
  description:
    "How I grow organic traffic and leads: benchmark, technical audit, keyword research, a 90-day roadmap, on-page fixes, content, local SEO, AI search visibility and monthly reporting.",
};

const stats = [
  { value: "9", label: "clear steps" },
  { value: "4", label: "phases" },
  { value: "2", label: "weeks to a roadmap" },
  { value: "1", label: "report every month" },
];

const caseFacts = [
  { step: 4, text: "Roadmap planned one sell hub per brand, model pages and city pages" },
  { step: 6, text: "74 sell pages built in two waves, targeting high-intent seller searches" },
  { step: 6, text: "Daily Google impressions grew from about 119 to 598 in four months" },
  { step: 6, text: "Average position improved from 27 to 12, with 34 pages averaging top 10" },
  { step: 8, text: "Cited in 11 of 36 Perplexity answers, the #3 dealer in its market" },
  { step: 9, text: "Monthly reports tracked every page group against the same baseline" },
];

export default function SeoProcessPage() {
  return (
    <main className="min-h-screen bg-[hsl(0,0%,7%)]">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden pt-36 pb-20 sm:pt-44">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-24 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[hsl(45,100%,72%)]/[0.07] blur-3xl" />
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(hsl(0,0%,84%) 1px, transparent 1px), linear-gradient(90deg, hsl(0,0%,84%) 1px, transparent 1px)",
              backgroundSize: "56px 56px",
              maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
              WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
            }}
          />
          <span className="absolute left-[12%] top-40 h-2 w-2 rounded-full bg-[hsl(45,100%,72%)]/60 animate-float" />
          <span className="absolute right-[14%] top-64 h-1.5 w-1.5 rounded-full bg-[hsl(45,100%,72%)]/50 animate-float animation-delay-300" />
          <span className="absolute left-[22%] bottom-24 h-1.5 w-1.5 rounded-full bg-[hsl(45,100%,72%)]/40 animate-float animation-delay-600" />
        </div>

        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <div className="animate-fade-in-up">
            <ProcessSwitcher active="seo" />
          </div>
          <div className="animate-fade-in-up mb-6 inline-flex items-center gap-2 rounded-full border border-[hsl(45,100%,72%)]/40 bg-[hsl(240,2%,13%)]/80 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-[hsl(45,100%,72%)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[hsl(45,100%,72%)] animate-pulse-glow" />
            SEO project roadmap
          </div>
          <h1 className="animate-fade-in-up animation-delay-100 text-4xl font-extrabold leading-[1.1] text-[hsl(0,0%,98%)] sm:text-6xl">
            From audit to rankings,{" "}
            <span className="bg-gradient-to-r from-[hsl(45,100%,72%)] to-[hsl(45,54%,58%)] bg-clip-text text-transparent">
              one clear step at a time
            </span>
          </h1>
          <p className="animate-fade-in-up animation-delay-200 mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[hsla(0,0%,84%,0.75)]">
            Every SEO engagement I run follows the same proven path, built for Google and for AI search. You always
            know what I am working on, why it matters, and what it did for your traffic and leads.
          </p>

          <div className="animate-fade-in-up animation-delay-300 mt-10 flex flex-wrap justify-center gap-3">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[hsl(45,100%,72%)] to-[hsl(45,54%,58%)] px-6 py-3 font-bold text-[hsl(240,2%,12%)] transition-all duration-300 hover:scale-105 hover:shadow-[var(--shadow-gold-lg)] active:scale-95"
            >
              Grow my traffic <FiArrowRight />
            </Link>
            <a
              href="#roadmap"
              className="inline-flex items-center gap-2 rounded-lg border border-[hsl(0,0%,22%)] bg-[hsl(240,2%,13%)] px-6 py-3 font-semibold text-[hsl(0,0%,92%)] transition-all duration-300 hover:border-[hsl(45,100%,72%)] hover:text-[hsl(45,100%,72%)]"
            >
              See the roadmap <FiArrowDown />
            </a>
          </div>

          <div className="animate-fade-in-up animation-delay-400 mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-[hsl(0,0%,22%)] bg-[hsl(240,2%,13%)]/70 px-4 py-4 backdrop-blur-sm"
              >
                <div className="text-3xl font-extrabold text-[hsl(45,100%,72%)]">{s.value}</div>
                <div className="mt-1 text-xs uppercase tracking-[0.15em] text-[hsla(0,0%,84%,0.6)]">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap at a glance */}
      <section id="roadmap" className="border-t border-[hsl(0,0%,22%)]/50 bg-[hsl(240,2%,12%)] py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-3xl font-bold text-[hsl(0,0%,98%)] sm:text-4xl">The journey at a glance</h2>
              <div className="mx-auto mb-4 h-1 w-16 rounded bg-gradient-to-r from-[hsl(45,100%,72%)] to-[hsl(45,54%,58%)]" />
              <p className="mx-auto max-w-2xl text-[hsla(0,0%,84%,0.7)]">
                One week to benchmark and audit, one week to research and plan, then three months of focused work,
                with clear reporting every month after that.
              </p>
            </div>
          </ScrollReveal>

          {/* Desktop: animated road */}
          <div className="hidden px-6 pb-16 pt-6 md:block">
            <RoadmapMap track="seo" />
          </div>

          {/* Mobile: vertical timeline */}
          <div className="relative md:hidden">
            <div className="absolute bottom-3 left-[23px] top-3 w-0.5 rounded bg-gradient-to-b from-[hsl(45,100%,72%)] via-[hsl(45,54%,58%)] to-[hsl(45,100%,72%)]/20" />
            <ol className="space-y-6">
              {steps.map((step, i) => {
                const Icon = step.icon;
                return (
                  <li key={step.n}>
                    <ScrollReveal delay={i * 40}>
                      <a href={`#step-${step.n}`} className="flex items-start gap-4">
                        <span className="relative z-10 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border-2 border-[hsl(45,100%,72%)] bg-gradient-to-br from-[hsl(45,100%,72%)] to-[hsl(45,54%,58%)] text-lg font-extrabold text-[hsl(240,2%,12%)] shadow-[0_0_20px_hsla(45,100%,72%,0.35)]">
                          {step.n}
                        </span>
                        <span className="pt-1">
                          <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[hsl(45,100%,72%)]">
                            {step.day}
                          </span>
                          <span className="flex items-center gap-2 text-base font-bold text-[hsl(0,0%,98%)]">
                            <Icon className="h-4 w-4 text-[hsl(45,100%,72%)]" /> {step.title}
                          </span>
                          <span className="block text-sm text-[hsla(0,0%,84%,0.65)]">{step.tagline}</span>
                        </span>
                      </a>
                    </ScrollReveal>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Phase cards */}
          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {phases.map((phase, i) => (
              <ScrollReveal key={phase.id} delay={i * 100}>
                <div
                  className={`card-glow h-full rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 ${
                    phase.id === 4
                      ? "border-[hsl(45,100%,72%)]/50 bg-gradient-to-br from-[hsl(45,100%,72%)]/15 to-[hsl(240,2%,13%)]"
                      : "border-[hsl(0,0%,22%)] bg-[hsl(240,2%,13%)] hover:border-[hsl(45,100%,72%)]/50"
                  }`}
                >
                  <div className="mb-4 inline-flex rounded-full bg-[hsl(45,100%,72%)] px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.15em] text-[hsl(240,2%,12%)]">
                    Phase {phase.id} · {phase.steps}
                  </div>
                  <h3 className="text-xl font-bold text-[hsl(0,0%,98%)]">{phase.name}</h3>
                  <div className="mb-3 text-sm font-semibold text-[hsl(45,100%,72%)]">{phase.days}</div>
                  <p className="text-sm leading-relaxed text-[hsla(0,0%,84%,0.7)]">{phase.blurb}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <p className="mt-8 text-center text-xs text-[hsla(0,0%,84%,0.45)]">
            Typical timeline for a small to mid-sized business site. SEO compounds over time: most sites see early
            movement in the first 90 days, and you get the exact plan before we start.
          </p>
        </div>
      </section>

      {/* Step by step */}
      <section className="border-t border-[hsl(0,0%,22%)]/50 py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-3xl font-bold text-[hsl(0,0%,98%)] sm:text-4xl">Step by step</h2>
              <div className="mx-auto mb-4 h-1 w-16 rounded bg-gradient-to-r from-[hsl(45,100%,72%)] to-[hsl(45,54%,58%)]" />
              <p className="mx-auto max-w-2xl text-[hsla(0,0%,84%,0.7)]">
                What I do at every stage, what you receive, and how it played out on real client work.
              </p>
            </div>
          </ScrollReveal>
          <StepDetails track="seo" />
        </div>
      </section>

      {/* Case study */}
      <section className="border-t border-[hsl(0,0%,22%)]/50 bg-[hsl(240,1%,17%)] py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <ScrollReveal direction="left">
            <a
              href="https://wristaficionado.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="card-glow group block overflow-hidden rounded-2xl border border-[hsl(0,0%,22%)] bg-[hsl(240,2%,13%)] shadow-[var(--shadow-3)] transition-all duration-500 hover:border-[hsl(45,100%,72%)]/60"
            >
              <div className="flex items-center gap-1.5 border-b border-[hsl(0,0%,22%)] px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-[hsl(0,70%,60%)]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[hsl(45,100%,62%)]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[hsl(130,45%,50%)]" />
                <span className="ml-3 truncate rounded-md bg-[hsl(0,0%,7%)] px-3 py-1 text-xs text-[hsla(0,0%,84%,0.6)]">
                  wristaficionado.com
                </span>
              </div>
              <div className="relative aspect-[12/5] overflow-hidden">
                <Image
                  src="/wristaficionado.png"
                  alt="Wrist Aficionado website homepage"
                  fill
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </a>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <div>
              <div className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[hsl(45,100%,72%)]">Case study</div>
              <h2 className="mb-4 text-3xl font-bold leading-tight text-[hsl(0,0%,98%)] sm:text-4xl">
                Wrist Aficionado, a sell-page network that compounds
              </h2>
              <p className="mb-8 leading-relaxed text-[hsla(0,0%,84%,0.75)]">
                A luxury watch dealer with boutiques in New York, Miami and Beverly Hills wanted more sellers to find them
                on Google. Here is how the roadmap played out.
              </p>
              <ul className="space-y-3">
                {caseFacts.map((f, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[hsl(45,100%,72%)] to-[hsl(45,54%,58%)] text-xs font-extrabold text-[hsl(240,2%,12%)]">
                      {f.step}
                    </span>
                    <span className="pt-0.5 text-[hsl(0,0%,88%)]">{f.text}</span>
                  </li>
                ))}
              </ul>
              <a
                href="https://wristaficionado.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 font-semibold text-[hsl(45,100%,72%)] transition-all hover:gap-3"
              >
                Visit the live site <FiExternalLink />
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="scale">
            <div className="relative overflow-hidden rounded-3xl border border-[hsl(45,100%,72%)]/40 bg-gradient-to-br from-[hsl(240,2%,13%)] to-[hsl(0,0%,7%)] p-10 text-center shadow-[var(--shadow-gold-lg)] sm:p-14">
              <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[hsl(45,100%,72%)]/10 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[hsl(45,54%,58%)]/10 blur-3xl" />
              <h2 className="relative text-3xl font-bold text-[hsl(0,0%,98%)] sm:text-4xl">Ready for Week 1?</h2>
              <p className="relative mx-auto mt-4 max-w-xl leading-relaxed text-[hsla(0,0%,84%,0.75)]">
                It starts with access and a baseline. Share your site and your goals, and I will show you where the
                first wins are.
              </p>
              <div className="relative mt-8 flex flex-wrap justify-center gap-3">
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[hsl(45,100%,72%)] to-[hsl(45,54%,58%)] px-6 py-3 font-bold text-[hsl(240,2%,12%)] transition-all duration-300 hover:scale-105 hover:shadow-[var(--shadow-gold-lg)] active:scale-95"
                >
                  Start with an audit <FiArrowRight />
                </Link>
                <a
                  href="mailto:markjhayguibone@gmail.com"
                  className="inline-flex items-center gap-2 rounded-lg border border-[hsl(0,0%,22%)] bg-[hsl(240,2%,13%)] px-6 py-3 font-semibold text-[hsl(0,0%,92%)] transition-all duration-300 hover:border-[hsl(45,100%,72%)] hover:text-[hsl(45,100%,72%)]"
                >
                  <FiMail /> Email me
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </main>
  );
}
