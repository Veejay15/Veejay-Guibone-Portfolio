import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Experience from "@/components/Experience";
import Tools from "@/components/Tools";
import Portfolio from "@/components/Portfolio";
import AITools from "@/components/AITools";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SiteGlobe from "@/components/SiteGlobe";

export default function Home() {
  return (
    <>
    <SiteGlobe />
    <main className="relative z-[1] min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Experience />
      <Tools />
      <Portfolio />
      <AITools />
      <Contact />
      <Footer />
    </main>
    </>
  );
}
