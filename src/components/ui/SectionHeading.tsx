"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { VaporType } from "@/components/VaporType";
import { cn, EASE } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  align?: "left" | "center";
}

export function SectionHeading({ eyebrow, title, align = "left" }: SectionHeadingProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <header ref={ref} className={cn("mb-12", align === "center" && "text-center")}>
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={inView ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.6, ease: EASE }}
        className="hero-reveal eyebrow mb-3"
      >
        {eyebrow}
      </motion.p>
      <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
        <VaporType lines={[title]} play={inView} duration={1.4} />
      </h2>
    </header>
  );
}
