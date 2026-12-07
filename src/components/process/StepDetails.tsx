import { FiCheck, FiPackage, FiStar } from "react-icons/fi";
import ScrollReveal from "@/components/ScrollReveal";
import { phases as webPhases, steps as webSteps } from "./processData";
import { seoPhases, seoSteps } from "./seoData";

export default function StepDetails({ track = "web" }: { track?: "web" | "seo" }) {
  const phases = track === "seo" ? seoPhases : webPhases;
  const steps = track === "seo" ? seoSteps : webSteps;
  return (
    <div className="relative">
      {/* Vertical spine */}
      <div className="absolute left-[27px] top-2 bottom-2 hidden w-px bg-gradient-to-b from-[hsl(45,100%,72%)]/60 via-[hsl(0,0%,22%)] to-[hsl(45,100%,72%)]/60 sm:block" />

      <div className="space-y-10">
        {steps.map((step, i) => {
          const phase = phases.find((p) => p.id === step.phase)!;
          const Icon = step.icon;
          const firstOfPhase = i === 0 || steps[i - 1].phase !== step.phase;
          return (
            <div key={step.n} id={`step-${step.n}`} className="scroll-mt-28">
              {firstOfPhase && (
                <ScrollReveal className="mb-6 sm:pl-20">
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <span className="text-xs font-bold uppercase tracking-[0.25em] text-[hsl(45,100%,72%)]">
                      Phase {phase.id} · {phase.days}
                    </span>
                    <h3 className="text-2xl font-bold text-[hsl(0,0%,98%)]">{phase.name}</h3>
                  </div>
                </ScrollReveal>
              )}

              <div className="relative sm:pl-20">
                {/* Spine node */}
                <div className="absolute left-0 top-6 hidden h-14 w-14 items-center justify-center rounded-2xl border border-[hsl(45,100%,72%)]/40 bg-[hsl(240,2%,13%)] text-lg font-extrabold text-[hsl(45,100%,72%)] shadow-[var(--shadow-gold)] sm:flex">
                  {String(step.n).padStart(2, "0")}
                </div>

                <ScrollReveal direction={i % 2 === 0 ? "left" : "right"}>
                  <article className="card-glow group rounded-2xl border border-[hsl(0,0%,22%)] bg-[hsl(240,2%,13%)] p-6 transition-all duration-300 hover:border-[hsl(45,100%,72%)]/50 sm:p-8">
                    <header className="mb-5 flex flex-wrap items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[hsl(0,0%,22%)] bg-gradient-to-br from-[hsl(45,100%,72%)]/20 to-[hsl(45,54%,58%)]/5 text-[hsl(45,100%,72%)] transition-transform duration-300 group-hover:scale-110">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="mr-auto">
                        <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[hsla(0,0%,84%,0.5)] sm:hidden">
                          Step {step.n}
                        </div>
                        <h4 className="text-xl font-bold text-[hsl(0,0%,98%)] transition-colors group-hover:text-[hsl(45,100%,72%)]">
                          {step.title}
                        </h4>
                      </div>
                      <span className="rounded-full border border-[hsl(45,100%,72%)]/40 bg-[hsl(0,0%,7%)] px-3 py-1 text-xs font-semibold text-[hsl(45,100%,72%)]">
                        {step.day}
                      </span>
                    </header>

                    <p className="mb-6 leading-relaxed text-[hsla(0,0%,84%,0.8)]">{step.summary}</p>

                    <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
                      <div>
                        <div className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[hsla(0,0%,84%,0.5)]">
                          What I do
                        </div>
                        <ul className="space-y-2.5">
                          {step.doing.map((item) => (
                            <li key={item} className="flex gap-3 text-sm leading-relaxed text-[hsl(0,0%,84%)]">
                              <FiCheck className="mt-0.5 h-4 w-4 flex-shrink-0 text-[hsl(45,100%,72%)]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-4">
                        <div className="rounded-xl border border-[hsl(45,100%,72%)]/30 bg-gradient-to-br from-[hsl(45,100%,72%)]/10 to-transparent p-4">
                          <div className="mb-1.5 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[hsl(45,100%,72%)]">
                            <FiPackage className="h-3.5 w-3.5" /> What you get
                          </div>
                          <p className="text-sm leading-relaxed text-[hsl(0,0%,92%)]">{step.deliverable}</p>
                        </div>

                        {step.proof && (
                          <div className="rounded-xl border border-[hsl(0,0%,22%)] bg-[hsl(0,0%,7%)]/60 p-4">
                            <div className="mb-1.5 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[hsla(0,0%,84%,0.55)]">
                              <FiStar className="h-3.5 w-3.5 text-[hsl(45,100%,72%)]" /> {track === "seo" ? "From real client work" : "From a real build"}
                            </div>
                            <p className="text-sm italic leading-relaxed text-[hsla(0,0%,84%,0.75)]">{step.proof}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
