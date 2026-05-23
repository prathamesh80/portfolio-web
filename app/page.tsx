import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Leadership from "@/components/sections/Leadership";
import AIChat from "@/components/sections/AIChat";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/Footer";
import ClientParticles from "@/components/ClientParticles";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <ClientParticles />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Leadership />
      <AIChat />
      <Contact />
      <Footer />
    </main>
  );
}
