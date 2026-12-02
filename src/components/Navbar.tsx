"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { HiMenuAlt3, HiX } from "react-icons/hi";

const navLinks = [
  { href: "/#about", label: "About" },
  { href: "/#services", label: "Services" },
  { href: "/process", label: "Process" },
  { href: "/#experience", label: "Experience" },
  { href: "/#portfolio", label: "Portfolio" },
  { href: "/#projects", label: "AI Tools" },
  { href: "/#contact", label: "Contact" },
];

// On the homepage, smooth-scroll to the section. Elsewhere, let the link
// navigate to the homepage section (for example from /process).
function scrollIfOnPage(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
  if (!href.startsWith("/#")) return;
  const el = document.querySelector(href.slice(1));
  if (el) {
    e.preventDefault();
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[hsl(240,2%,12%)]/95 backdrop-blur-lg shadow-[var(--shadow-2)] border-b border-[hsl(0,0%,22%)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link
            href="/"
            className="text-xl font-bold text-white group transition-transform duration-300 hover:scale-105"
          >
            VG<span className="text-[hsl(45,100%,72%)] group-hover:animate-pulse-glow">.</span>
          </Link>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={(e) => scrollIfOnPage(e, link.href)}
                className="text-sm font-medium text-[hsl(0,0%,84%)] hover:text-[hsl(45,100%,72%)] transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-[hsl(45,100%,72%)] after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/#contact"
              onClick={(e) => scrollIfOnPage(e, "/#contact")}
              className="bg-gradient-to-r from-[hsl(45,100%,72%)] to-[hsl(45,54%,58%)] text-[hsl(240,2%,12%)] px-5 py-2 rounded-lg text-sm font-bold hover:shadow-[var(--shadow-gold)] transition-all duration-300 hover:scale-105 active:scale-95"
            >
              Hire Me
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 text-[hsl(0,0%,84%)] hover:text-[hsl(45,100%,72%)] transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <HiX className="w-6 h-6" /> : <HiMenuAlt3 className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            isOpen ? "max-h-[28rem] opacity-100 pb-4" : "max-h-0 opacity-0"
          }`}
        >
          <div className="border-t border-[hsl(0,0%,22%)] pt-2">
            {navLinks.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                className="block py-3 text-sm text-[hsl(0,0%,84%)] hover:text-[hsl(45,100%,72%)] hover:pl-2 transition-all"
                onClick={(e) => {
                  setIsOpen(false);
                  scrollIfOnPage(e, link.href);
                }}
                style={{ animationDelay: `${i * 50}ms` }}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/#contact"
              className="block mt-2 bg-gradient-to-r from-[hsl(45,100%,72%)] to-[hsl(45,54%,58%)] text-[hsl(240,2%,12%)] px-5 py-2 rounded-lg text-sm font-bold text-center"
              onClick={(e) => {
                setIsOpen(false);
                scrollIfOnPage(e, "/#contact");
              }}
            >
              Hire Me
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
