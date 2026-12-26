"use client";

import { motion } from "framer-motion";
import { EASE } from "@/lib/utils";

export function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: EASE }}
      className="mb-12"
    >
      <p className="eyebrow mb-3">{eyebrow}</p>
      <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h2>
    </motion.header>
  );
}
