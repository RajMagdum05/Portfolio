"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";
import Reveal from "@/components/Reveal";
import Container from "@/components/ui/Container";
import { MUTED } from "@/lib/motion";

const PARAGRAPHS = [
  "I'm Raj. Curiosity has shaped almost everything about me.",
  "I like noticing the problems people quietly live with — the ones too ordinary to complain about.",
  "Technology came later. It became my way of doing something about what I noticed.",
];

/* Each paragraph owns a window of scroll progress:
   it rises into focus, holds, then yields — staying visible but muted. */
const WINDOWS: [number, number, number][] = [
  [0.3, 0.4, 0.48],
  [0.48, 0.58, 0.66],
  [0.66, 0.76, 1],
];

/**
 * Chapter 02 — meeting the protagonist.
 * The portrait opens as the sole focus, then drifts aside as the
 * introduction is discovered one thought at a time.
 */
export default function MeetRaj({ portraitSrc }: { portraitSrc: string }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const portraitX = useTransform(scrollYProgress, [0.08, 0.32], ["0%", "-56%"]);
  const portraitScale = useTransform(scrollYProgress, [0.08, 0.32], [1, 0.92]);

  return (
    <section ref={ref} id="meet-raj" className="relative md:h-[300vh]">
      <div className="sticky top-0 hidden h-screen items-center justify-center overflow-hidden px-6 md:flex">
        <motion.div
          style={reduced ? undefined : { x: portraitX, scale: portraitScale }}
          className="relative z-10"
        >
          <Portrait src={portraitSrc} />
        </motion.div>

        <div className="absolute left-1/2 top-1/2 hidden w-[min(40vw,520px)] -translate-y-1/2 md:block">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-soft">
            02 — Meet Raj
          </p>
          <div className="mt-8 space-y-6">
            {PARAGRAPHS.map((text, i) => (
              <Paragraph
                key={i}
                text={text}
                progress={scrollYProgress}
                window={WINDOWS[i]}
                reduced={!!reduced}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Static composition on small screens — the story, without the theater */}
      <Container className="py-28 md:hidden">
        <Reveal>
          <Portrait src={portraitSrc} />
        </Reveal>
        <Reveal as="p" delay={0.1} className="mt-12 font-mono text-[11px] uppercase tracking-[0.3em] text-soft">
          02 — Meet Raj
        </Reveal>
        <div className="mt-8 space-y-6">
          {PARAGRAPHS.map((text, i) => (
            <Reveal
              key={i}
              as="p"
              delay={0.08 * i}
              className="font-serif text-2xl leading-[1.35] tracking-tight text-foreground"
            >
              {text}
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Paragraph({
  text,
  progress,
  window: [start, hold, end],
  reduced,
}: {
  text: string;
  progress: MotionValue<number>;
  window: [number, number, number];
  reduced: boolean;
}) {
  const isLast = end >= 1;
  const opacity = useTransform(
    progress,
    isLast ? [start, hold] : [start, hold, end, end + 0.06],
    isLast ? [0, 1] : [0, 1, 1, MUTED]
  );
  const y = useTransform(progress, [start, hold], [18, 0]);

  return (
    <motion.p
      style={reduced ? undefined : { opacity, y }}
      className="font-serif text-[clamp(1.4rem,2vw,1.8rem)] leading-[1.35] tracking-tight text-foreground"
    >
      {text}
    </motion.p>
  );
}

function Portrait({ src }: { src: string }) {
  return (
    <div className="relative aspect-[3/4] w-[min(72vw,380px)] overflow-hidden rounded-3xl border border-line bg-surface shadow-[0_8px_30px_rgba(28,25,23,0.06)]">
      <Image
        src={src}
        alt="Raj Magdum"
        fill
        className="object-cover"
        sizes="(max-width: 768px) 72vw, 380px"
        preload
      />
    </div>
  );
}
