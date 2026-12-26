"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EXPERIENCE } from "@/data/portfolio";
import { EASE } from "@/lib/utils";

export function Experience() {
  const list = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 75%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });

  return (
    <section id="experience" className="px-5 py-24">
      <div className="mx-auto max-w-3xl">
        <SectionHeading eyebrow="Experience" title="Where I've Been" />

        <div ref={list} className="relative pl-8 sm:pl-12">
          <div aria-hidden="true" className="absolute inset-y-0 left-1.5 w-px bg-line">
            <motion.div className="h-full w-full origin-top bg-accent motion-reduce:!transform-none" style={{ scaleY }} />
          </div>

          <ol className="space-y-6">
            {EXPERIENCE.map((entry) => (
              <motion.li
                key={entry.title}
                className="relative"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, ease: EASE }}
              >
                <span
                  aria-hidden="true"
                  className="absolute top-8 -left-8 size-3.5 rounded-full border-2 border-accent bg-bg sm:-left-12"
                />
                <GlassCard className="p-6">
                  <p className="font-mono text-xs text-accent">{entry.period}</p>
                  <h3 className="mt-2 font-display text-xl font-semibold">{entry.title}</h3>
                  <p className="mt-2 text-muted">{entry.description}</p>
                </GlassCard>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
