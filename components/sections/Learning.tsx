"use client";

import { motion, useReducedMotion } from "framer-motion";
import Reveal from "@/components/Reveal";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Five attempts at reaching a goal, drawn one after another.
 * Early tries wander and fall short; later ones get straighter
 * and further — the learning is visible, not explained.
 */
const ATTEMPTS = [
  { d: "M0 40 C 60 10, 90 75, 150 50 C 190 32, 210 70, 240 58", reach: 0.38 },
  { d: "M0 40 C 70 65, 130 12, 200 48 C 250 72, 300 35, 350 50", reach: 0.55 },
  { d: "M0 40 C 90 20, 180 60, 270 42 C 340 30, 400 52, 460 44", reach: 0.72 },
  { d: "M0 40 C 110 32, 230 50, 350 40 C 430 34, 500 44, 560 40", reach: 0.88 },
  { d: "M0 40 C 140 38, 300 42, 640 40", reach: 1 },
];

export default function Learning() {
  const reduced = useReducedMotion();

  return (
    <section id="learning" className="relative py-32 md:py-44">
      <Container>
        <SectionHeader
          number="05 — Reinforcement learning"
          title="Try. Fail. Adjust. Try again."
          description="I've been training agents that learn from their own mistakes — and the part that hooked me isn't the math. It's watching attempt fifty succeed where attempt one wandered off. Below: five attempts at the same goal, in order."
        />

        <div className="mt-20 space-y-7 md:mt-28">
          {ATTEMPTS.map((a, i) => (
            <div key={i} className="flex items-center gap-5 md:gap-8">
              <span className="w-20 shrink-0 font-mono text-[10px] uppercase tracking-[0.25em] text-faint">
                Attempt {String(i + 1).padStart(2, "0")}
              </span>
              <div className="relative h-[60px] flex-1">
                <svg
                  viewBox="0 0 640 80"
                  preserveAspectRatio="none"
                  className="h-full w-full overflow-visible"
                  aria-hidden
                >
                  {/* goal line */}
                  <line
                     x1="640"
                     y1="8"
                     x2="640"
                     y2="72"
                     stroke="currentColor"
                     strokeOpacity="0.15"
                     strokeDasharray="3 5"
                  />
                  <motion.path
                    d={a.d}
                    fill="none"
                    stroke="currentColor"
                    strokeOpacity={0.35 + a.reach * 0.55}
                    strokeWidth={1.5}
                    initial={reduced ? false : { pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true, margin: "-20% 0px" }}
                    transition={{
                      duration: 1.4,
                      delay: 0.35 * i,
                      ease: EASE,
                    }}
                  />
                  {a.reach === 1 && (
                    <motion.circle
                      cx="640"
                      cy="40"
                      r="5"
                      fill="currentColor"
                      initial={reduced ? false : { scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, margin: "-20% 0px" }}
                      transition={{ duration: 0.5, delay: 0.35 * i + 1.3 }}
                    />
                  )}
                </svg>
              </div>
              <span className="hidden w-16 shrink-0 text-right font-mono text-[10px] text-faint md:block">
                {Math.round(a.reach * 100)}%
              </span>
            </div>
          ))}
        </div>

        <Reveal className="mt-16 md:mt-24">
          <p className="max-w-xl border-l border-line pl-5 font-serif text-xl leading-[1.7] text-foreground/80 md:text-2xl">
            The agent never gets told the answer. It earns it — one slightly
            better attempt at a time. I recognized the process immediately.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
