import { AboutSkills } from "@/components/sections/AboutSkills";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { KineticMarquee } from "@/components/sections/KineticMarquee";
import { Philosophy } from "@/components/sections/Philosophy";
import { Projects } from "@/components/sections/Projects";
import { RecordShelf } from "@/components/sections/RecordShelf";

export default function Home() {
  return (
    <>
      <Hero />
      <KineticMarquee />
      <Philosophy />
      <AboutSkills />
      <Projects />
      <Experience />
      <RecordShelf />
      <Contact />
    </>
  );
}
