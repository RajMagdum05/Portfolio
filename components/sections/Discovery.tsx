"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";
import Reveal from "@/components/Reveal";
import Artifact from "@/components/Artifact";
import Container from "@/components/ui/Container";

export type DiscoveryAssets = {
  rewardGraph: boolean;
  environment: boolean;
};

/* Four attempts at the same goal. Early paths wander and fall short;
   the last one is direct. The learning is visible, never explained. */
const ATTEMPTS = [
  {
    d: "M20 110 C 90 30, 130 180, 210 120 C 260 84, 270 160, 300 150",
    end: 0.42,
  },
  {
    d: "M20 110 C 110 170, 200 40, 300 130 C 360 180, 420 90, 470 120",
    end: 0.64,
  },
  {
    d: "M20 110 C 140 70, 300 150, 440 105 C 520 82, 580 125, 620 112",
    end: 0.86,
  },
  { d: "M20 110 C 200 104, 480 116, 700 110", end: 1 },
];

/* Each attempt draws inside its own scroll window. */
const DRAW: [number, number][] = [
  [0.06, 0.2],
  [0.24, 0.38],
  [0.42, 0.56],
  [0.6, 0.72],
];

const BEATS = [
  { word: "Explore.", window: [0.06, 0.1, 0.2, 0.24] },
  { word: "Make mistakes.", window: [0.24, 0.28, 0.38, 0.42] },
  { word: "Improve.", window: [0.42, 0.46, 0.68, 0.72] },
] as const;

/**
 * Chapter 06 — learning, watched from the outside.
 * A line explores, fails, and finds its way. The visitor sees
 * learning happen without a single technical word.
 */
export default function Discovery({ assets }: { assets: DiscoveryAssets }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  return (
    <section id="learning" className="relative">
      <Container size="narrow" className="pt-40 text-center md:pt-56">
        <Reveal as="p" className="font-mono text-[11px] uppercase tracking-[0.3em] text-soft">
          06 — Learning to learn
        </Reveal>
        <Reveal as="h2" delay={0.1} className="mt-8 font-serif text-3xl leading-[1.15] tracking-tight md:text-5xl">
          What if learning didn&apos;t begin with instructions?
        </Reveal>
        <Reveal as="p" delay={0.3} className="mt-6 font-serif text-2xl italic leading-[1.3] text-foreground/85 md:text-3xl">
          What if it began with exploration?
        </Reveal>
      </Container>

      {reduced ? (
        <StaticLearning />
      ) : (
        <div ref={ref} className="relative h-[340vh]">
          <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden px-6">
            <LearningCanvas progress={scrollYProgress} />

            {/* The beats */}
            <div className="relative mt-12 h-10 w-full text-center">
              {BEATS.map(({ word, window: w }) => (
                <Beat key={word} progress={scrollYProgress} window={w}>
                  {word}
                </Beat>
              ))}
            </div>

            {/* The climax */}
            <Climax progress={scrollYProgress} />
          </div>
        </div>
      )}

      {/* Artifacts — secondary, validating */}
      <Container className="pt-24">
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal>
            <Artifact
              src="/rl/reward-graph.png"
              alt="Reward curve across training runs"
              exists={assets.rewardGraph}
              aspect="aspect-[16/10]"
            />
          </Reveal>
          <Reveal delay={0.12}>
            <Artifact
              src="/rl/environment.png"
              alt="The learning environment"
              exists={assets.environment}
              aspect="aspect-[16/10]"
            />
          </Reveal>
        </div>
        <Reveal as="p" delay={0.15} className="mt-6 text-center font-mono text-[12px] uppercase tracking-[0.2em] text-soft">
          A reinforcement learning environment, built from scratch
        </Reveal>
      </Container>

      {/* Reflection */}
      <Container size="narrow" className="py-40 text-center md:py-56">
        <Reveal as="p" className="font-serif text-2xl leading-[1.45] tracking-tight md:text-3xl">
          The same process shapes the way I build:
        </Reveal>
        <Reveal as="p" delay={0.25} className="mt-6 font-serif text-2xl italic leading-[1.45] text-accent md:text-3xl">
          observe, experiment, learn, repeat.
        </Reveal>
      </Container>
    </section>
  );
}

function LearningCanvas({ progress }: { progress: MotionValue<number> }) {
  return (
    <div className="w-full max-w-3xl">
      <svg
        viewBox="0 0 720 220"
        className="h-auto w-full overflow-visible"
        aria-label="An agent's path improving across four attempts, from wandering to direct"
        role="img"
      >
        {/* the goal */}
        <line
          x1="700"
          y1="60"
          x2="700"
          y2="160"
          stroke="currentColor"
          strokeOpacity="0.18"
          strokeDasharray="3 6"
        />
        {ATTEMPTS.map((a, i) => (
          <AttemptPath key={i} attempt={a} index={i} progress={progress} />
        ))}
        <GoalDot progress={progress} />
      </svg>
    </div>
  );
}

function AttemptPath({
  attempt,
  index,
  progress,
}: {
  attempt: (typeof ATTEMPTS)[number];
  index: number;
  progress: MotionValue<number>;
}) {
  const [start, end] = DRAW[index];
  const pathLength = useTransform(progress, [start, end], [0, 1]);
  const isFinal = index === ATTEMPTS.length - 1;
  // Earlier attempts recede once the next one begins — failure fading in importance.
  const opacity = useTransform(
    progress,
    isFinal ? [start, start + 0.02] : [start, start + 0.02, end + 0.08, end + 0.18],
    isFinal ? [0, 0.9] : [0, 0.65, 0.65, 0.18]
  );

  return (
    <motion.path
      d={attempt.d}
      fill="none"
      stroke="currentColor"
      strokeWidth={isFinal ? 2 : 1.5}
      strokeLinecap="round"
      style={{ pathLength, opacity }}
    />
  );
}

function GoalDot({ progress }: { progress: MotionValue<number> }) {
  const scale = useTransform(progress, [0.7, 0.74], [0, 1]);
  const opacity = useTransform(progress, [0.7, 0.74], [0, 1]);
  return (
    <motion.circle
      cx="700"
      cy="110"
      r="6"
      fill="currentColor"
      style={{ scale, opacity, transformOrigin: "700px 110px" }}
    />
  );
}

function Beat({
  progress,
  window: [a, b, c, d],
  children,
}: {
  progress: MotionValue<number>;
  window: readonly [number, number, number, number];
  children: React.ReactNode;
}) {
  const opacity = useTransform(progress, [a, b, c, d], [0, 1, 1, 0]);
  return (
    <motion.p
      style={{ opacity }}
      className="absolute inset-x-0 font-mono text-[12px] uppercase tracking-[0.35em] text-muted"
    >
      {children}
    </motion.p>
  );
}

function Climax({ progress }: { progress: MotionValue<number> }) {
  const oneOpacity = useTransform(progress, [0.78, 0.84], [0, 1]);
  const twoOpacity = useTransform(progress, [0.9, 0.96], [0, 1]);
  return (
    <div className="mt-10 text-center">
      <motion.p
        style={{ opacity: oneOpacity }}
        className="font-serif text-2xl leading-[1.3] tracking-tight md:text-4xl"
      >
        It wasn&apos;t programmed with the answer.
      </motion.p>
      <motion.p
        style={{ opacity: twoOpacity }}
        className="mt-4 font-serif text-2xl italic leading-[1.3] text-accent md:text-4xl"
      >
        It discovered it.
      </motion.p>
    </div>
  );
}

/** Reduced motion: the finished picture plus the same words, no scrubbing. */
function StaticLearning() {
  return (
    <Container size="narrow" className="pt-24 text-center">
      <svg
        viewBox="0 0 720 220"
        className="h-auto w-full"
        aria-label="An agent's path improving across four attempts, from wandering to direct"
        role="img"
      >
        <line
          x1="700"
          y1="60"
          x2="700"
          y2="160"
          stroke="currentColor"
          strokeOpacity="0.18"
          strokeDasharray="3 6"
        />
        {ATTEMPTS.map((a, i) => (
          <path
            key={i}
            d={a.d}
            fill="none"
            stroke="currentColor"
            strokeOpacity={i === ATTEMPTS.length - 1 ? 0.9 : 0.2}
            strokeWidth={i === ATTEMPTS.length - 1 ? 2 : 1.5}
            strokeLinecap="round"
          />
        ))}
        <circle cx="700" cy="110" r="6" fill="currentColor" />
      </svg>
      <p className="mt-10 font-mono text-[12px] uppercase tracking-[0.35em] text-muted">
        Explore. Make mistakes. Improve.
      </p>
      <p className="mt-10 font-serif text-2xl leading-[1.3] tracking-tight md:text-4xl">
        It wasn&apos;t programmed with the answer.
      </p>
      <p className="mt-4 font-serif text-2xl italic leading-[1.3] text-accent md:text-4xl">
        It discovered it.
      </p>
    </Container>
  );
}
