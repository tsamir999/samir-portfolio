import { AboutSkills } from "@/components/sections/AboutSkills";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { KineticMarquee } from "@/components/sections/KineticMarquee";
import { MusicMarquee } from "@/components/sections/MusicMarquee";
import { Philosophy } from "@/components/sections/Philosophy";
import { Projects } from "@/components/sections/Projects";

export default function Home() {
  return (
    <>
      <Hero />
      <KineticMarquee />
      <Philosophy />
      <AboutSkills />
      <MusicMarquee />
      <Projects />
      <Experience />
      <Contact />
    </>
  );
}
