"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import Container from "@/components/ui/Container";

/**
 * Sticky scene: the portrait begins centered, then drifts left
 * as the introduction enters from the right — a conversation,
 * not a slideshow.
 */
export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const portraitX = useTransform(scrollYProgress, [0.15, 0.5], ["0%", "-58%"]);
  const portraitScale = useTransform(scrollYProgress, [0.15, 0.5], [1, 0.92]);
  const textOpacity = useTransform(scrollYProgress, [0.4, 0.62], [0, 1]);
  const textY = useTransform(scrollYProgress, [0.4, 0.62], [28, 0]);

  return (
    <section ref={ref} className="relative h-[260vh]" id="about">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden px-6">
        <motion.div
          style={
            reduced ? undefined : { x: portraitX, scale: portraitScale }
          }
          className="relative z-10 hidden md:block"
        >
          <Portrait />
        </motion.div>

        {/* Static layout on small screens */}
        <div className="md:hidden">
          <Portrait />
        </div>

        <motion.div
          style={reduced ? undefined : { opacity: textOpacity, y: textY }}
          className="absolute left-1/2 top-1/2 hidden w-[min(40vw,520px)] -translate-y-1/2 md:block"
        >
          <AboutText />
        </motion.div>
      </div>

      <Container className="pb-24 md:hidden">
        <AboutText />
      </Container>
    </section>
  );
}

function Portrait() {
  return (
    <div className="relative aspect-[3/4] w-[min(72vw,360px)] overflow-hidden rounded-xl border border-line bg-gradient-to-b from-[#15140f] to-[#0a0a08]">
      {/* Replace with <Image src="/portrait.jpg" .../> when a photo is added */}
      <div className="absolute inset-0 flex items-end p-6">
        <span className="font-serif text-5xl text-foreground/20">RM</span>
      </div>
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(70%_50%_at_50%_20%,rgba(216,211,200,0.08),transparent)]"
      />
    </div>
  );
}

function AboutText() {
  return (
    <div className="mt-12 md:mt-0">
      <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-muted">
        01 — About
      </p>
      <h2 className="mt-6 font-serif text-3xl leading-snug tracking-tight md:text-4xl">
        I build things by paying attention to what people actually do.
      </h2>
      <p className="mt-6 text-[15px] leading-[1.8] text-muted">
        Not what they say in surveys. What they reach for, what they abandon,
        what they quietly work around. Every project in this story began with
        an observation about a person — a customer, a friend, sometimes
        myself — and only later became technology.
      </p>
      <p className="mt-4 text-[15px] leading-[1.8] text-muted">
        What follows isn&apos;t a résumé. It&apos;s the path, in order, with
        the dead ends left in.
      </p>
    </div>
  );
}
