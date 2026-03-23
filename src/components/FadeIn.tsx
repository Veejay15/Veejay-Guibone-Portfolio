"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export default function FadeIn({ children, delay = 0, className = "" }: FadeInProps) {
  const { ref, isVisible } = useScrollReveal(0);

  return (
    <div
      ref={ref}
      className={`fade-in-on-scroll ${isVisible ? "visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
