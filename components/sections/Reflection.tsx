"use client";

import { motion, useReducedMotion } from "framer-motion";
import Magnetic from "@/components/Magnetic";
import Container from "@/components/ui/Container";

const EASE = [0.22, 1, 0.36, 1] as const;

const LINES = [
  "I don't start with technology.",
  "I start with people.",
  "That includes myself.",
];

export default function Reflection() {
  const reduced = useReducedMotion();

  return (
    <section
      className="relative flex min-h-screen flex-col items-center justify-center py-32"
      id="reflection"
    >
      <Container size="default" className="flex flex-col items-center justify-center">
        <motion.p
          initial={reduced ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-20% 0px" }}
          transition={{ duration: 1.2 }}
          className="font-mono text-[11px] uppercase tracking-[0.35em] text-faint"
        >
          07 — What changed
        </motion.p>

        <div className="mt-14 text-center">
          {LINES.map((line, i) => (
            <motion.p
              key={line}
              initial={reduced ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-25% 0px" }}
              transition={{
                duration: 1.1,
                delay: 0.4 + i * 0.9,
                ease: EASE,
              }}
              className={`font-serif tracking-[-0.02em] ${
                i === 2
                  ? "mt-12 text-[clamp(1.6rem,4.5vw,3rem)] text-accent"
                  : "text-[clamp(1.9rem,5.5vw,3.8rem)] leading-[1.25]"
              }`}
            >
              {line}
            </motion.p>
          ))}
        </div>

        <motion.div
          initial={reduced ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 1, delay: 3 }}
          className="mt-20"
        >
          <Magnetic>
            <a
              href="mailto:rehansanadi007@gmail.com"
              data-cursor
              className="inline-block rounded-full border border-foreground/25 px-8 py-3 font-mono text-[11px] uppercase tracking-[0.25em] text-foreground/80 transition-colors duration-300 hover:border-foreground/60 hover:text-foreground"
            >
              Say hello
            </a>
          </Magnetic>
        </motion.div>
      </Container>
    </section>
  );
}
