"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import Reveal from "@/components/Reveal";
import Artifact from "@/components/Artifact";
import Container from "@/components/ui/Container";

export type TransformationAssets = {
  before: boolean;
  after: boolean;
};

const BEATS = [
  "It wasn't one decision.",
  "It was thousands.",
  "Quiet choices.",
  "Repeated consistently.",
  "Until they changed everything.",
];

/**
 * Chapter 07 — the philosophy turned inward.
 * The callback comes full circle, the before photograph sits alone,
 * and the transformation is earned through scroll — never performed.
 */
export default function Transformation({
  assets,
}: {
  assets: TransformationAssets;
}) {
  return (
    <section id="transformation" className="relative">
      <Callback />

      <PhotoCrossfade assets={assets} />

      {/* The beats — one quiet thought at a time */}
      <Container size="narrow" className="pt-40 text-center md:pt-56">
        <div className="space-y-14 md:space-y-20">
          {BEATS.map((line, i) => (
            <Reveal
              key={line}
              as="p"
              delay={0.05 * i}
              className="font-serif text-2xl leading-[1.3] tracking-tight md:text-4xl"
            >
              {line}
            </Reveal>
          ))}
        </div>
        <Reveal as="p" delay={0.2} className="mt-16 font-mono text-[12px] uppercase tracking-[0.3em] text-soft">
          25 kilograms, across two years
        </Reveal>
      </Container>

      {/* Reflection */}
      <Container size="narrow" className="pt-40 text-center md:pt-56">
        <Reveal as="p" className="font-serif text-3xl leading-[1.2] tracking-tight md:text-5xl">
          Progress rarely comes from one breakthrough.
        </Reveal>
        <Reveal as="p" delay={0.3} className="mt-8 font-serif text-3xl italic leading-[1.2] tracking-tight text-accent md:text-5xl">
          It comes from showing up again tomorrow.
        </Reveal>
      </Container>

      {/* Final connection */}
      <Container size="narrow" className="py-40 text-center md:py-56">
        <Reveal as="p" className="mx-auto max-w-lg text-[16px] leading-[1.9] text-muted">
          The same mindset shapes the way I build products, learn new
          skills, and approach difficult problems.
        </Reveal>
      </Container>
    </section>
  );
}

/** "I don't start with technology. / I start with people. / That includes me." */
function Callback() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const one = useTransform(scrollYProgress, [0.18, 0.28], [0, 1]);
  const two = useTransform(scrollYProgress, [0.34, 0.44], [0, 1]);
  const three = useTransform(scrollYProgress, [0.52, 0.62], [0, 1]);
  const threeY = useTransform(scrollYProgress, [0.52, 0.62], [18, 0]);

  if (reduced) {
    return (
      <Container size="narrow" className="pt-40 text-center md:pt-56">
        <p className="font-serif text-[clamp(1.8rem,4.5vw,3.4rem)] leading-[1.15] tracking-[-0.01em]">
          I don&apos;t start with technology.
        </p>
        <p className="mt-4 font-serif text-[clamp(1.8rem,4.5vw,3.4rem)] leading-[1.15] tracking-[-0.01em]">
          I start with people.
        </p>
        <p className="mt-10 font-serif text-[clamp(1.6rem,4vw,3rem)] italic leading-[1.15] text-accent">
          That includes me.
        </p>
      </Container>
    );
  }

  return (
    <div ref={ref} className="relative h-[240vh]">
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center px-6 text-center">
        <motion.p
          style={{ opacity: one }}
          className="font-serif text-[clamp(1.8rem,4.5vw,3.4rem)] leading-[1.15] tracking-[-0.01em]"
        >
          I don&apos;t start with technology.
        </motion.p>
        <motion.p
          style={{ opacity: two }}
          className="mt-4 font-serif text-[clamp(1.8rem,4.5vw,3.4rem)] leading-[1.15] tracking-[-0.01em]"
        >
          I start with people.
        </motion.p>
        <motion.p
          style={{ opacity: three, y: threeY }}
          className="mt-10 font-serif text-[clamp(1.6rem,4vw,3rem)] italic leading-[1.15] text-accent"
        >
          That includes me.
        </motion.p>
      </div>
    </div>
  );
}

/** The before photograph sits alone; the after is earned through scroll. */
function PhotoCrossfade({ assets }: { assets: TransformationAssets }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const afterOpacity = useTransform(scrollYProgress, [0.35, 0.75], [0, 1]);
  const captionOpacity = useTransform(scrollYProgress, [0.78, 0.9], [0, 1]);

  if (reduced) {
    return (
      <Container size="narrow" className="pt-32">
        <div className="grid gap-6 md:grid-cols-2">
          <Artifact
            src="/transformation/before.jpg"
            alt="Raj, at the beginning of the change"
            exists={assets.before}
            aspect="aspect-[3/4]"
          />
          <Artifact
            src="/transformation/after.jpg"
            alt="Raj, two years of quiet choices later"
            exists={assets.after}
            aspect="aspect-[3/4]"
          />
        </div>
      </Container>
    );
  }

  return (
    <div ref={ref} className="relative h-[260vh]">
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center px-6">
        <div className="relative w-[min(80vw,380px)]">
          <Artifact
            src="/transformation/before.jpg"
            alt="Raj, at the beginning of the change"
            exists={assets.before}
            aspect="aspect-[3/4]"
            sizes="(max-width: 768px) 80vw, 380px"
          />
          <motion.div
            style={{ opacity: afterOpacity }}
            className="absolute inset-0"
          >
            <Artifact
              src="/transformation/after.jpg"
              alt="Raj, two years of quiet choices later"
              exists={assets.after}
              aspect="aspect-[3/4]"
              sizes="(max-width: 768px) 80vw, 380px"
              className="h-full"
            />
          </motion.div>
        </div>
        <motion.p
          style={{ opacity: captionOpacity }}
          className="mt-8 font-mono text-[11px] uppercase tracking-[0.3em] text-soft"
        >
          The same person, paying attention
        </motion.p>
      </div>
    </div>
  );
}
