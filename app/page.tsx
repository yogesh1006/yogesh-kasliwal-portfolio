import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Expertise from "@/components/Expertise";
import Decisions from "@/components/Decisions";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Stats />
      <Expertise />
      <Experience />
      <Decisions />
      <Projects />
      <Skills />
      <Education />
      <Contact />
    </main>
  );
}
