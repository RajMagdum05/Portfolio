"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { EASE } from "@/lib/motion";

/**
 * Chapter 01 — the philosophy, alone on screen.
 * No buttons, no introductions. As scrolling begins the statement
 * scales down a few percent, drifts upward and gently yields,
 * handing the screen to the person behind it.
 */
export default function Opening() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.85], [1, 0.93]);
  const y = useTransform(scrollYProgress, [0, 0.85], [0, -64]);
  const opacity = useTransform(scrollYProgress, [0.45, 0.95], [1, 0]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);

  const line = (text: string, i: number) => (
    <span key={text} className="block overflow-hidden">
      <motion.span
        className="block"
        initial={reduced ? false : { y: "108%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1.3, delay: 0.4 + i * 0.18, ease: EASE }}
      >
        {text}
      </motion.span>
    </span>
  );

  return (
    <section ref={ref} id="opening" className="relative h-[180vh]">
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center px-6">
        <motion.h1
          style={reduced ? undefined : { scale, y, opacity }}
          className="max-w-5xl text-center font-serif text-[clamp(2.7rem,8vw,6.5rem)] leading-[1.04] tracking-[-0.02em]"
        >
          {line("I don't start with technology.", 0)}
          {line("I start with people.", 1)}
        </motion.h1>

        <motion.div
          style={reduced ? undefined : { opacity: cueOpacity }}
          className="absolute bottom-10"
          aria-hidden
        >
          <motion.span
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 2.2 }}
            className="scroll-hint block h-10 w-px bg-foreground/35"
          />
        </motion.div>
      </div>
    </section>
  );
}
