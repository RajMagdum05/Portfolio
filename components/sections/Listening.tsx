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
import ProjectHeader from "@/components/ProjectHeader";
import SpreadDeck from "@/components/SpreadDeck";
import Container from "@/components/ui/Container";

export type ListeningAssets = {
  curiosity: boolean;
  certificate: boolean;
  team: boolean;
  field: boolean[];
  yumyoo: { splash: boolean; offers: boolean; payment: boolean };
};

/**
 * Chapter 03 — Learning to Listen Before Building.
 * Five cinematic beats: curiosity → people → the field →
 * the philosophy → Yumyoo emerging from the research.
 * No timeline. No achievements. Moments, not milestones.
 */
export default function Listening({ assets }: { assets: ListeningAssets }) {
  return (
    <section id="listening" className="relative">
      {/* Beat 1 — Curiosity */}
      <Container size="narrow" className="pt-32 md:pt-44">
        <Reveal as="p" className="font-mono text-[11px] uppercase tracking-[0.3em] text-soft">
          03 — Learning to listen before building
        </Reveal>
        <Reveal delay={0.15} className="mt-16">
          <Artifact
            src="/raj/curiosity.jpg"
            alt="Where the curiosity began"
            exists={assets.curiosity}
            aspect="aspect-[4/3]"
            className="mx-auto max-w-md"
          />
        </Reveal>
        <Reveal as="h2" delay={0.25} className="mt-14 text-center font-serif text-3xl leading-[1.1] tracking-tight md:text-5xl">
          It started with curiosity.
        </Reveal>
        <Reveal as="p" delay={0.35} className="mx-auto mt-6 max-w-md text-center text-[16px] leading-[1.8] text-muted">
          I wanted to understand why some ideas genuinely improve
          people&apos;s lives.
        </Reveal>
      </Container>

      {/* Beat 2 — People */}
      <Container className="pt-32 md:pt-48">
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal>
            <Artifact
              src="/ecell/certificate.jpg"
              alt="E-Cell IIT Bombay — Campus Ambassador"
              exists={assets.certificate}
              aspect="aspect-[4/3]"
            />
          </Reveal>
          <Reveal delay={0.12}>
            <Artifact
              src="/ecell/team.jpg"
              alt="The team, mid-build"
              exists={assets.team}
              aspect="aspect-[4/3]"
            />
          </Reveal>
        </div>
        <Reveal as="h2" delay={0.2} className="mt-14 font-serif text-3xl leading-[1.1] tracking-tight md:text-5xl">
          Great ideas become stronger when they&apos;re shared.
        </Reveal>
        <Reveal as="p" delay={0.3} className="mt-6 max-w-md text-[16px] leading-[1.8] text-muted">
          With E-Cell IIT Bombay, I learned that the best solutions rarely
          emerge alone.
        </Reveal>
      </Container>

      {/* Beat 3 — The Field. The slowest moment in the chapter. */}
      <Container size="narrow" className="pt-32 md:pt-48">
        <Reveal as="p" className="text-center font-serif text-2xl italic leading-[1.4] text-foreground/85 md:text-3xl">
          Ideas are easy.
          <br />
          Understanding reality is harder.
        </Reveal>

        <div className="mt-24 space-y-16 md:mt-32 md:space-y-24">
          {[0, 1].map((i) => (
            <Reveal key={i} delay={0.1}>
              <Artifact
                src={`/research/field-${i + 1}.jpg`}
                alt={
                  i === 0
                    ? "Listening to street food vendors about their day"
                    : "Field research — watching real routines, not assumptions"
                }
                exists={assets.field[i] ?? false}
                aspect="aspect-[3/2]"
                sizes="(max-width: 768px) 90vw, 672px"
              />
            </Reveal>
          ))}
        </div>

        <Reveal as="h2" delay={0.1} className="mt-20 text-center font-serif text-3xl leading-[1.1] tracking-tight md:text-5xl">
          We stopped assuming.
        </Reveal>
        <Reveal as="p" delay={0.2} className="mx-auto mt-6 max-w-md text-center text-[16px] leading-[1.8] text-muted">
          We listened before building.
        </Reveal>
      </Container>

      {/* Beat 4 — The philosophy landmark */}
      <Philosophy />

      {/* Beat 5 — Yumyoo emerges */}
      <Container className="pb-32 md:pb-48">
        <ProjectHeader
          eyebrow="First product — born from the field"
          name="Yumyoo"
          tagline="Eventually, those conversations became Yumyoo."
        />

        <div className="mt-12 md:mt-16">
          <SpreadDeck>
            {(
              [
                ["offers", "Yumyoo — offers"],
                ["splash", "Yumyoo — ready before you arrive"],
                ["payment", "Yumyoo — payment"],
              ] as const
            ).map(([key, alt]) => (
              <Artifact
                key={key}
                src={`/yumyoo/${key}.png`}
                alt={alt}
                exists={assets.yumyoo[key]}
                aspect="aspect-[9/19]"
                sizes="(max-width: 768px) 52vw, 240px"
                className="shadow-[0_20px_50px_-24px_rgba(28,25,23,0.35)]"
              />
            ))}
          </SpreadDeck>
        </div>

        <Reveal as="p" delay={0.2} className="mx-auto mt-12 max-w-md text-center text-[15px] leading-[1.8] text-muted">
          Order ahead from local food courts. Skip the queue. Pick up the
          moment you arrive — built from what the vendors told us, not what
          we assumed.
        </Reveal>
      </Container>
    </section>
  );
}

/**
 * The mid-film typographic landmark. Two lines, one pause.
 * "The best ideas don't begin with innovation." — then —
 * "They begin with paying attention."
 */
function Philosophy() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const oneOpacity = useTransform(scrollYProgress, [0.22, 0.34], [0, 1]);
  const oneY = useTransform(scrollYProgress, [0.22, 0.34], [22, 0]);
  const twoOpacity = useTransform(scrollYProgress, [0.46, 0.58], [0, 1]);
  const twoY = useTransform(scrollYProgress, [0.46, 0.58], [22, 0]);

  return (
    <div ref={ref} className="relative h-[200vh]">
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center px-6 text-center">
        <motion.p
          style={reduced ? undefined : { opacity: oneOpacity, y: oneY }}
          className="max-w-4xl font-serif text-[clamp(1.9rem,4.8vw,3.8rem)] leading-[1.12] tracking-[-0.01em]"
        >
          The best ideas don&apos;t begin with innovation.
        </motion.p>
        <motion.p
          style={reduced ? undefined : { opacity: twoOpacity, y: twoY }}
          className="mt-8 max-w-4xl font-serif text-[clamp(1.9rem,4.8vw,3.8rem)] leading-[1.12] tracking-[-0.01em] text-accent"
        >
          They begin with paying attention.
        </motion.p>
      </div>
    </div>
  );
}
