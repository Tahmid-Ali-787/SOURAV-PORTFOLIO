import About from "@/components/sections/About";
import Certifications from "@/components/sections/Certifications";
import Contact from "@/components/sections/Contact";
import Education from "@/components/sections/Education";
import Experience from "@/components/sections/Experience";
import Hero from "@/components/sections/Hero";
import Journal from "@/components/sections/Journal";
import Projects from "@/components/sections/Projects";
import Services from "@/components/sections/Services";
import Skills from "@/components/sections/Skills";
import Testimonial from "@/components/sections/Testimonial";
import BlueprintRule from "@/components/BlueprintRule";
import Marquee from "@/components/Marquee";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <BlueprintRule
          label="Section break — capabilities / sheet 03"
          className="bg-ivory"
        />
        <Skills />
        <Projects />
        <BlueprintRule
          label="Section break — academic record / sheet 05"
          className="bg-ivory"
        />
        <Education />
        <Experience />
        <Certifications />
        <Services />
        <Testimonial />
        <Journal />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
