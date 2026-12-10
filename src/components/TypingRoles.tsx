"use client";

import { useEffect, useState } from "react";

/** Types each role, pauses, deletes it, then moves to the next one. */
export default function TypingRoles({ roles }: { roles: string[] }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setText(roles[index]);
      const t = setTimeout(() => setIndex((i) => (i + 1) % roles.length), 2500);
      return () => clearTimeout(t);
    }
    const full = roles[index];
    let delay = deleting ? 35 : 70;
    if (!deleting && text === full) delay = 1800;
    if (deleting && text === "") delay = 350;

    const t = setTimeout(() => {
      if (!deleting && text === full) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setIndex((i) => (i + 1) % roles.length);
      } else {
        setText(deleting ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1));
      }
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, index, roles]);

  return (
    <span className="inline-flex items-center font-mono">
      <span className="text-[hsl(45,54%,58%)] mr-2">&gt;</span>
      <span className="text-[hsl(45,100%,72%)]">{text}</span>
      <span
        className="ml-0.5 inline-block w-[0.55em] h-[1.1em] bg-[hsl(45,100%,72%)] align-middle"
        style={{ animation: "caret-blink 1s step-end infinite" }}
        aria-hidden="true"
      />
    </span>
  );
}
