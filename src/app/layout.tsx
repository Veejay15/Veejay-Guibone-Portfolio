import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Veejay Guibone | WordPress Developer, AI Automations Engineer & SEO Project Manager",
  description:
    "WordPress developer, AI automations engineer, and SEO project manager based in Davao City, Philippines. Building high-performing websites, automating workflows, and driving organic growth.",
  keywords: [
    "WordPress Developer",
    "AI Automations Engineer",
    "SEO Project Manager",
    "Shopify Support",
    "Web Developer",
    "Davao City",
    "Freelancer",
  ],
  openGraph: {
    title: "Veejay Guibone | WordPress Developer, AI Automations Engineer & SEO Project Manager",
    description:
      "WordPress developer, AI automations engineer, and SEO project manager.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
