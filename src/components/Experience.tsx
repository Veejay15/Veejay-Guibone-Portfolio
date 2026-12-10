"use client";

import ScrollReveal from "./ScrollReveal";
import { FiCalendar } from "react-icons/fi";

const experiences = [
  {
    company: "Makarios Marketing",
    role: "SEO Project Manager | WordPress Developer",
    period: "Dec 2024 - Feb 2026",
    description: [
      "Led SEO strategy and project management for client campaigns.",
      "Managed keyword research, on-page optimization, and content planning.",
      "Built and maintained WordPress websites for clients.",
      "Coordinated with content teams to drive organic traffic growth.",
      "Utilized Semrush, Ahrefs, and Surfer SEO for data-driven decisions.",
    ],
  },
  {
    company: "Upwork (Freelance)",
    role: "AI Automations Engineer | WordPress Developer",
    period: "Aug 2022 - Nov 2024",
    description: [
      "Automated reporting and store management tasks for e-commerce clients with Make.com, Zapier, and n8n.",
      "Connected client tools and CRMs through REST APIs, webhooks, and JSON data.",
      "Automated WordPress site tasks, including form-to-CRM lead routing, backups, and plugin update checks.",
      "Built automated reports in Google Sheets that pulled store and campaign data for clients.",
      "Set up Shopify order, inventory, and customer notification workflows that cut manual store work.",
      "Used ChatGPT and the OpenAI API to draft product descriptions, content, and support replies, with a person reviewing before publishing.",
      "Created email and CRM automations for lead follow-ups, tagging, and nurturing sequences.",
    ],
  },
  {
    company: "90 Day Languages",
    role: "Web Developer",
    period: "Jan 2019 - Aug 2022",
    description: [
      "Developed and maintained WordPress websites for e-commerce and e-learning platforms.",
      "Managed server migration and hosting environments.",
      "Handled plugin and theme updates, ensuring site stability.",
      "Managed content calendars and scheduling.",
    ],
  },
  {
    company: "Sutherland Global Services",
    role: "Supervisor | Team Leader",
    period: "Jan 2015 - Jan 2019",
    description: [
      "Managed a team of agents across retail, telco, and hospitality programs.",
      "Drove performance through effective coaching and mentoring.",
      "Handled escalation calls and support tickets.",
      "Developed internal tools using HTML, CSS, and JavaScript.",
    ],
  },
  {
    company: "Sutherland Global Services",
    role: "Customer Service Representative",
    period: "Aug 2014 - Jan 2015",
    description: [
      "Provided customer service for retail, telco, and hospitality programs.",
      "Built internal tools with HTML, CSS, and JavaScript.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 bg-[hsl(240,2%,12%)]/35">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[hsl(0,0%,98%)] mb-4">
              Work Experience
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-[hsl(45,100%,72%)] to-[hsl(45,54%,58%)] rounded mx-auto" />
          </div>
        </ScrollReveal>

        <div className="relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[hsl(45,100%,72%)]/50 via-[hsl(0,0%,22%)] to-[hsl(0,0%,22%)]/0" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <ScrollReveal
                key={`${exp.company}-${exp.period}`}
                direction={index % 2 === 0 ? "left" : "right"}
                delay={index * 100}
              >
                <div
                  className={`relative flex flex-col md:flex-row gap-8 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="hidden md:block absolute left-1/2 top-6 w-4 h-4 bg-[hsl(45,100%,72%)] rounded-full -translate-x-1/2 border-4 border-[hsl(240,2%,12%)] shadow-[0_0_10px_hsla(45,100%,72%,0.4)] z-10" />

                  <div className="md:w-1/2" />
                  <div
                    className={`md:w-1/2 ${
                      index % 2 === 0 ? "md:pl-12" : "md:pr-12"
                    }`}
                  >
                    <div className="card-glow bg-[hsl(240,2%,13%)] rounded-xl p-6 border border-[hsl(0,0%,22%)] hover:border-[hsl(45,100%,72%)] transition-all duration-400 shadow-[var(--shadow-1)]">
                      <div className="flex items-center gap-2 mb-3">
                        <FiCalendar className="w-3.5 h-3.5 text-[hsl(45,100%,72%)]" />
                        <span className="text-xs font-medium text-[hsl(45,100%,72%)]">
                          {exp.period}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-[hsl(0,0%,98%)]">
                        {exp.role}
                      </h3>
                      <p className="text-sm text-[hsl(45,54%,58%)] mb-3">{exp.company}</p>
                      <ul className="space-y-2">
                        {exp.description.map((item, i) => (
                          <li key={i} className="text-sm text-[hsl(0,0%,84%)] flex gap-2">
                            <span className="text-[hsl(45,100%,72%)] mt-0.5 flex-shrink-0">&#9656;</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
