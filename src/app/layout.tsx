import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Veejay Guibone | WordPress Developer, SEO Project Manager & Shopify Support",
  description:
    "Experienced WordPress developer, SEO project manager, and Shopify support specialist based in Davao City, Philippines. Building high-performing websites and driving organic growth.",
  keywords: [
    "WordPress Developer",
    "SEO Project Manager",
    "Shopify Support",
    "Web Developer",
    "Davao City",
    "Freelancer",
  ],
  openGraph: {
    title: "Veejay Guibone | WordPress Developer, SEO Project Manager & Shopify Support",
    description:
      "Experienced WordPress developer, SEO project manager, and Shopify support specialist.",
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
