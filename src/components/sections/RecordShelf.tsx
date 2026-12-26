"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { SONGS } from "@/data/portfolio";
import { EASE } from "@/lib/utils";

/** A shelf of favourite records. Each sleeve slides its vinyl out and opens Spotify. */
export function RecordShelf() {
  if (SONGS.length === 0) return null;

  return (
    <section id="records" className="px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Off the clock" title="The Record Shelf" align="center" />

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SONGS.map((song, index) => (
            <motion.li
              key={song.url}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: (index % 3) * 0.08, duration: 0.6, ease: EASE }}
            >
              <SpotlightCard>
                <a
                  href={song.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-glass flex items-center gap-4 p-4"
                >
                  <span className="relative size-20 shrink-0 transition-[margin] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:mr-8 motion-safe:group-focus-visible:mr-8">
                    {/* The disc tucked behind the sleeve. */}
                    <span
                      aria-hidden="true"
                      className="vinyl absolute inset-1 rounded-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:translate-x-10 motion-safe:group-focus-visible:translate-x-10"
                    >
                      <span
                        className="absolute inset-[34%] rounded-full bg-cover motion-safe:group-hover:animate-spin"
                        style={{ backgroundImage: `url(${song.cover})` }}
                      />
                    </span>
                    <Image
                      src={song.cover}
                      alt=""
                      width={80}
                      height={80}
                      unoptimized
                      className="relative size-20 rounded-lg object-cover shadow-lg"
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="line-clamp-2 font-display leading-snug font-semibold">{song.title}</span>
                    <span className="mt-1 block truncate text-sm text-muted">{song.artist}</span>
                  </span>
                  <ArrowUpRight
                    className="size-4 shrink-0 self-start text-muted transition-colors group-hover:text-accent"
                    aria-hidden="true"
                  />
                  <span className="sr-only">(opens in Spotify)</span>
                </a>
              </SpotlightCard>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
