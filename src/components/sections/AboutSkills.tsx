"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { ChromaWaves } from "@/components/ChromaWaves";
import { SkillConstellation } from "@/components/SkillConstellation";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { BIO, PROFILE, SKILLS } from "@/data/portfolio";
import { EASE } from "@/lib/utils";

function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <motion.div
      className="h-full"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay, duration: 0.7, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function AboutSkills() {
  return (
    <section id="about" className="relative px-5 py-24">
      <ChromaWaves className="opacity-60 [mask-image:linear-gradient(transparent,#000_25%,#000_75%,transparent)]" />

      <div className="relative mx-auto max-w-6xl">
        <SectionHeading eyebrow="About" title="Builder first." align="center" />

        <div className="grid gap-4 md:grid-cols-2">
          {BIO.map((paragraph, index) => (
            <Reveal key={paragraph} delay={index * 0.1}>
              <SpotlightCard className="p-7 sm:p-8">
                <p className="font-mono text-xs text-accent">0{index + 1}</p>
                <p className="mt-4 leading-relaxed text-body sm:text-lg">{paragraph}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        <p className="my-8 text-center font-mono text-xs tracking-wider text-muted uppercase">
          {PROFILE.standing} · {PROFILE.location}
        </p>

        <div className="mb-4 grid gap-4 md:grid-cols-3">
          {SKILLS.map((group, groupIndex) => (
            <Reveal key={group.category} delay={groupIndex * 0.1}>
              <SpotlightCard className="p-6">
                <h3 className="eyebrow mb-4 text-center">{group.category}</h3>
                <ul className="flex flex-wrap justify-center gap-2">
                  {group.items.map((skill) => (
                    <li key={skill} className="rounded-full bg-surface px-3.5 py-1.5 text-sm text-body">
                      {skill}
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <SkillConstellation />
        </Reveal>
      </div>
    </section>
  );
}
