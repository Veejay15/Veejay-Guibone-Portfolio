import Link from "next/link";
import { FiLayout, FiTrendingUp } from "react-icons/fi";

const tabs = [
  { key: "web", href: "/process", label: "Website build", icon: FiLayout },
  { key: "seo", href: "/seo-process", label: "SEO", icon: FiTrendingUp },
] as const;

export default function ProcessSwitcher({ active }: { active: "web" | "seo" }) {
  return (
    <nav
      aria-label="Choose a process"
      className="mx-auto mb-8 inline-flex rounded-full border border-[hsl(0,0%,22%)] bg-[hsl(240,2%,13%)]/80 p-1 backdrop-blur-sm"
    >
      {tabs.map((t) => {
        const Icon = t.icon;
        const on = t.key === active;
        return (
          <Link
            key={t.key}
            href={t.href}
            aria-current={on ? "page" : undefined}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-all duration-300 ${
              on
                ? "bg-gradient-to-r from-[hsl(45,100%,72%)] to-[hsl(45,54%,58%)] text-[hsl(240,2%,12%)] shadow-[0_0_20px_hsla(45,100%,72%,0.3)]"
                : "text-[hsla(0,0%,84%,0.7)] hover:text-[hsl(45,100%,72%)]"
            }`}
          >
            <Icon className="h-4 w-4" />
            {t.label}
          </Link>
        );
      })}
    </nav>
  );
}
