"use client";

import ScrollReveal from "./ScrollReveal";
import {
  FaWordpress, FaShopify, FaAmazon, FaSlack, FaHtml5,
} from "react-icons/fa";
import { SiSemrush, SiGoogleanalytics } from "react-icons/si";
import { HiOutlineMail } from "react-icons/hi";
import { FiDatabase, FiTool, FiBarChart2, FiMonitor, FiCpu, FiZap } from "react-icons/fi";
import { SiOpenai } from "react-icons/si";

const tools = [
  { name: "WordPress", icon: <FaWordpress className="w-5 h-5" /> },
  { name: "Shopify", icon: <FaShopify className="w-5 h-5" /> },
  { name: "Semrush", icon: <SiSemrush className="w-5 h-5" /> },
  { name: "Ahrefs", icon: <FiBarChart2 className="w-5 h-5" /> },
  { name: "Surfer SEO", icon: <SiGoogleanalytics className="w-5 h-5" /> },
  { name: "Google Suite", icon: <HiOutlineMail className="w-5 h-5" /> },
  { name: "Microsoft Tools", icon: <FiMonitor className="w-5 h-5" /> },
  { name: "ActiveCampaign", icon: <FiDatabase className="w-5 h-5" /> },
  { name: "Amazon", icon: <FaAmazon className="w-5 h-5" /> },
  { name: "Slack", icon: <FaSlack className="w-5 h-5" /> },
  { name: "HTML/CSS/JS", icon: <FaHtml5 className="w-5 h-5" /> },
  { name: "Known CRM", icon: <FiTool className="w-5 h-5" /> },
  { name: "Make.com", icon: <FiZap className="w-5 h-5" /> },
  { name: "Claude AI", icon: <FiCpu className="w-5 h-5" /> },
  { name: "Claude Code", icon: <FiCpu className="w-5 h-5" /> },
  { name: "ChatGPT", icon: <SiOpenai className="w-5 h-5" /> },
];

export default function Tools() {
  return (
    <section className="py-20 bg-[hsl(240,1%,17%)]/35">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[hsl(0,0%,98%)] mb-4">
              Tools & Technologies
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-[hsl(45,100%,72%)] to-[hsl(45,54%,58%)] rounded mx-auto" />
          </div>
        </ScrollReveal>

        <div className="flex flex-wrap justify-center gap-4">
          {tools.map((tool, i) => (
            <ScrollReveal key={tool.name} direction="scale" delay={i * 60}>
              <div className="card-glow flex items-center gap-3 px-5 py-3 rounded-xl border border-[hsl(0,0%,22%)] bg-[hsl(240,2%,13%)] font-medium text-sm text-[hsl(0,0%,84%)] hover:border-[hsl(45,100%,72%)] hover:text-[hsl(45,100%,72%)] transition-all duration-300 cursor-default group">
                <span className="text-[hsl(45,100%,72%)] opacity-60 group-hover:opacity-100 transition-opacity">
                  {tool.icon}
                </span>
                {tool.name}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
