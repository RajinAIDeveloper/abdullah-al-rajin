import Hero from "@/components/ui/Hero";
import Skills from "@/components/ui/Skills";
import Products from "@/components/ui/Products";
import About from "@/components/ui/About";
import Experience from "@/components/ui/Experience";
import Services from "@/components/ui/Services";
import Contact from "@/components/ui/Contact";
import Footer from "@/components/ui/Footer";
import Projects from "@/components/ui/Projects";
import CursorBackground from "@/components/ui/CursorBackground";
import { BackgroundBeams } from "@/components/ui/BackgroundBeams";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen relative overflow-hidden bg-gray-50 dark:bg-black selection:bg-blue-500 selection:text-white">
      <BackgroundBeams /> {/* Global Ambient Background */}
      <CursorBackground />
      <div className="relative z-10"> {/* Content z-index */}
        <Hero />
        <Skills />
        <Products />
        <Services />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}
