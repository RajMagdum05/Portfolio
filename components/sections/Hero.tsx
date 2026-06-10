"use client";

import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const reduced = useReducedMotion();

  const line = (text: string, i: number) => (
    <span key={text} className="block overflow-hidden">
      <motion.span
        className="block"
        initial={reduced ? false : { y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1.2, delay: 0.5 + i * 0.16, ease: EASE }}
      >
        {text}
      </motion.span>
    </span>
  );

  return (
    <section id="hero" className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6">
      <div className="hero-light" aria-hidden />

      <motion.p
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 0.2 }}
        className="mb-10 font-mono text-[11px] uppercase tracking-[0.35em] text-muted"
      >
        Raj Magdum — builder
      </motion.p>

      <h1 className="max-w-5xl text-center font-serif text-[clamp(2.4rem,7vw,5.5rem)] leading-[1.08] tracking-[-0.02em]">
        {line("I don't start with technology.", 0)}
        {line("I start with people.", 1)}
      </h1>

      <motion.p
        initial={reduced ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.4, ease: EASE }}
        className="mt-10 max-w-md text-center text-sm leading-relaxed text-muted"
      >
        A story about listening first, building second — told one chapter at a
        time.
      </motion.p>

      <motion.div
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
        className="absolute bottom-10 flex flex-col items-center gap-3"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-faint">
          Scroll
        </span>
        <span className="scroll-hint block h-10 w-px bg-foreground/40" />
      </motion.div>
    </section>
  );
}
