"use client";

import Image from "next/image";
import { FiArrowDown } from "react-icons/fi";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-[hsl(0,0%,7%)] text-white overflow-hidden">
      {/* Animated background particles */}
      <div className="absolute inset-0">
        {/* Large ambient glow */}
        <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-[hsl(45,100%,72%)] rounded-full blur-[200px] opacity-[0.04]" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-[hsl(45,54%,58%)] rounded-full blur-[180px] opacity-[0.03]" />

        {/* Floating dots */}
        <div className="absolute top-[15%] left-[10%] w-1.5 h-1.5 bg-[hsl(45,100%,72%)] rounded-full opacity-30" style={{ animation: "float 6s ease-in-out infinite" }} />
        <div className="absolute top-[25%] right-[15%] w-1 h-1 bg-[hsl(45,100%,72%)] rounded-full opacity-20" style={{ animation: "float 8s ease-in-out infinite 1s" }} />
        <div className="absolute top-[60%] left-[5%] w-2 h-2 bg-[hsl(45,100%,72%)] rounded-full opacity-15" style={{ animation: "float 7s ease-in-out infinite 2s" }} />
        <div className="absolute top-[80%] right-[25%] w-1 h-1 bg-[hsl(45,54%,58%)] rounded-full opacity-25" style={{ animation: "float 5s ease-in-out infinite 0.5s" }} />
        <div className="absolute top-[45%] left-[20%] w-1.5 h-1.5 bg-[hsl(45,54%,58%)] rounded-full opacity-20" style={{ animation: "float 9s ease-in-out infinite 3s" }} />
        <div className="absolute top-[10%] right-[40%] w-1 h-1 bg-[hsl(45,100%,72%)] rounded-full opacity-15" style={{ animation: "float 6s ease-in-out infinite 1.5s" }} />
        <div className="absolute top-[70%] left-[40%] w-1.5 h-1.5 bg-[hsl(45,100%,72%)] rounded-full opacity-10" style={{ animation: "float 10s ease-in-out infinite 4s" }} />

        {/* Diagonal line accents */}
        <div className="absolute top-0 right-[30%] w-px h-[200px] bg-gradient-to-b from-transparent via-[hsl(45,100%,72%)]/10 to-transparent rotate-[20deg]" />
        <div className="absolute bottom-0 left-[20%] w-px h-[300px] bg-gradient-to-b from-transparent via-[hsl(45,100%,72%)]/5 to-transparent -rotate-[15deg]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Text content */}
          <div className="flex-1 text-center lg:text-left">
            <p className="text-[hsl(45,100%,72%)] font-medium mb-4 animate-fade-in-up tracking-wider uppercase text-sm">
              Hello, I&apos;m
            </p>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 text-[hsl(0,0%,98%)] animate-fade-in-up animation-delay-200 leading-tight">
              Veejay Guibone
            </h1>
            <div className="overflow-hidden mb-4 animate-fade-in-up animation-delay-400">
              <p className="text-xl sm:text-2xl lg:text-[1.3rem] xl:text-[1.35rem] text-[hsl(0,0%,84%)]">
                <span className="text-[hsl(45,100%,72%)] whitespace-nowrap">WordPress Developer</span>
                {" | "}
                <span className="text-[hsl(45,100%,72%)] whitespace-nowrap">AI Automations Engineer</span>
                {" | "}
                <span className="text-[hsl(45,100%,72%)] whitespace-nowrap">SEO Project Manager</span>
              </p>
            </div>
            <p className="text-lg text-[hsla(0,0%,84%,0.7)] mb-10 max-w-xl animate-fade-in-up animation-delay-600 mx-auto lg:mx-0">
              Turning complex problems into simple, beautiful, and high-performing
              digital experiences. Based in Davao City, Philippines.
            </p>
            <div className="flex flex-wrap gap-4 animate-fade-in-up animation-delay-600 justify-center lg:justify-start">
              <a
                href="#portfolio"
                className="group bg-gradient-to-r from-[hsl(45,100%,72%)] to-[hsl(45,54%,58%)] text-[hsl(240,2%,12%)] px-8 py-3 rounded-lg font-bold hover:shadow-[var(--shadow-gold-lg)] transition-all duration-300 hover:scale-105 active:scale-95"
              >
                View My Work
                <span className="inline-block ml-2 transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
              </a>
              <a
                href="#contact"
                className="border-2 border-[hsl(0,0%,22%)] hover:border-[hsl(45,100%,72%)] text-[hsl(0,0%,84%)] hover:text-[hsl(45,100%,72%)] px-8 py-3 rounded-lg font-medium transition-all duration-300 hover:shadow-[var(--shadow-gold)]"
              >
                Get In Touch
              </a>
            </div>
          </div>

          {/* Profile photo with animated background shape */}
          <div className="flex-shrink-0 animate-fade-in-up animation-delay-400">
            <div className="relative">
              {/* Outer orbiting ring */}
              <div className="absolute -inset-8 rounded-full border border-[hsl(45,100%,72%)]/10" style={{ animation: "spin-slow 20s linear infinite" }} >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-[hsl(45,100%,72%)] rounded-full opacity-60 shadow-[0_0_10px_hsl(45,100%,72%)]" />
              </div>

              {/* Second orbiting ring */}
              <div className="absolute -inset-14 rounded-full border border-[hsl(45,54%,58%)]/5" style={{ animation: "spin-slow 30s linear infinite reverse" }}>
                <div className="absolute bottom-0 right-0 w-2 h-2 bg-[hsl(45,54%,58%)] rounded-full opacity-40 shadow-[0_0_8px_hsl(45,54%,58%)]" />
              </div>

              {/* Background shape */}
              <div className="absolute -inset-4 bg-gradient-to-br from-[hsl(45,100%,72%)]/15 via-[hsl(45,100%,72%)]/5 to-transparent rounded-full blur-sm" style={{ animation: "pulse-glow 3s ease-in-out infinite" }} />

              {/* Inner glow ring */}
              <div className="absolute -inset-1 bg-gradient-to-br from-[hsl(45,100%,72%)] via-[hsl(45,54%,58%)] to-[hsl(45,100%,72%)] rounded-full opacity-30 blur-[2px]" style={{ animation: "spin-slow 8s linear infinite" }} />

              {/* Photo container */}
              <div className="relative w-60 h-60 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden border-2 border-[hsl(45,100%,72%)]/40">
                <Image
                  src="/veejay-headshot.jpg"
                  alt="Veejay Guibone"
                  width={320}
                  height={320}
                  className="w-full h-full object-cover"
                  priority
                  quality={100}
                />
                {/* Subtle inner shadow for depth */}
                <div className="absolute inset-0 rounded-full shadow-[inset_0_0_30px_rgba(0,0,0,0.3)]" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in animation-delay-800">
        <span className="text-xs text-[hsla(0,0%,84%,0.5)] tracking-widest uppercase">Scroll</span>
        <div className="animate-bounce">
          <FiArrowDown className="w-5 h-5 text-[hsl(45,100%,72%)]/50" />
        </div>
      </div>
    </section>
  );
}
