"use client";

import { FiMail, FiPhone, FiGithub } from "react-icons/fi";
import { FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[hsl(0,0%,7%)]/50 text-white py-12 border-t border-[hsl(0,0%,22%)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <a href="#" className="text-2xl font-bold group">
              VG<span className="text-[hsl(45,100%,72%)]">.</span>
            </a>
            <p className="text-[hsla(0,0%,84%,0.5)] text-sm mt-1">
              WordPress Developer | AI Automations Engineer | SEO Project Manager
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="mailto:markjhayguibone@gmail.com"
              className="w-10 h-10 rounded-lg bg-[hsl(240,2%,13%)] border border-[hsl(0,0%,22%)] flex items-center justify-center text-[hsla(0,0%,84%,0.7)] hover:text-[hsl(45,100%,72%)] hover:border-[hsl(45,100%,72%)] hover:shadow-[var(--shadow-gold)] transition-all duration-300"
              aria-label="Email"
            >
              <FiMail className="w-4 h-4" />
            </a>
            <a
              href="tel:+639153518075"
              className="w-10 h-10 rounded-lg bg-[hsl(240,2%,13%)] border border-[hsl(0,0%,22%)] flex items-center justify-center text-[hsla(0,0%,84%,0.7)] hover:text-[hsl(45,100%,72%)] hover:border-[hsl(45,100%,72%)] hover:shadow-[var(--shadow-gold)] transition-all duration-300"
              aria-label="Phone"
            >
              <FiPhone className="w-4 h-4" />
            </a>
            <a
              href="https://github.com/veejay15"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-lg bg-[hsl(240,2%,13%)] border border-[hsl(0,0%,22%)] flex items-center justify-center text-[hsla(0,0%,84%,0.7)] hover:text-[hsl(45,100%,72%)] hover:border-[hsl(45,100%,72%)] hover:shadow-[var(--shadow-gold)] transition-all duration-300"
              aria-label="GitHub"
            >
              <FiGithub className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-lg bg-[hsl(240,2%,13%)] border border-[hsl(0,0%,22%)] flex items-center justify-center text-[hsla(0,0%,84%,0.7)] hover:text-[hsl(45,100%,72%)] hover:border-[hsl(45,100%,72%)] hover:shadow-[var(--shadow-gold)] transition-all duration-300"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="border-t border-[hsl(0,0%,22%)]/50 mt-8 pt-8 text-center">
          <p className="text-[hsla(0,0%,84%,0.4)] text-sm">
            &copy; {new Date().getFullYear()} Veejay Guibone. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
