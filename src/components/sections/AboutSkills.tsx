"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BIO, PROFILE, SKILLS } from "@/data/portfolio";
import { EASE } from "@/lib/utils";

export function AboutSkills() {
  return (
    <section id="about" className="px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="About" title="Builder first." />

        <div className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-5 text-lg leading-relaxed text-muted">
            {BIO.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className="font-mono text-xs tracking-wider uppercase">
              {PROFILE.standing} · {PROFILE.location}
            </p>
          </div>

          <div className="space-y-4">
            {SKILLS.map((group, groupIndex) => (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: groupIndex * 0.1, duration: 0.7, ease: EASE }}
              >
                <GlassCard className="p-6">
                  <h3 className="eyebrow mb-4">{group.category}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <li key={skill} className="glass rounded-full px-3.5 py-1.5 text-sm">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
