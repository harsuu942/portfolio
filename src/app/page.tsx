import Navbar from "../components/Navbar";
import Hero from "../components/sections/Hero";
import CrewlyOps from "../components/sections/CrewlyOps";
import Services from "../components/sections/Services";
import Projects from "../components/sections/Projects";
import Skills from "../components/sections/Skills";
import About from "../components/sections/About";
import Process from "../components/sections/Process";
import Testimonials from "../components/sections/Testimonials";
import FAQ from "../components/sections/FAQ";
import Contact from "../components/sections/Contact";
import Footer from "../components/sections/Footer";

export default function Page() {
  return (
    <main className="relative min-h-screen bg-slate-50 text-slate-900 dark:bg-[#0c0c0d] dark:text-slate-100 overflow-x-hidden transition-colors duration-300">
      <Navbar />
      <Hero />
      <CrewlyOps />
      <Services />
      <Projects />
      <Process />
      <Testimonials />
      <About />
      <Skills />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
