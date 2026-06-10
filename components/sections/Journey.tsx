"use client";

import { useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";

const EASE = [0.22, 1, 0.36, 1] as const;

const MILESTONES = [
  {
    year: "First steps",
    title: "Selling before building",
    summary: "Learning that nothing matters until someone wants it.",
    detail:
      "My first ventures weren't apps — they were conversations. Finding something people needed, getting it to them, and watching what happened next. The lesson stuck: demand first, everything else second.",
  },
  {
    year: "The shift",
    title: "From hustle to product",
    summary: "Realizing repeatable problems deserve built solutions.",
    detail:
      "When the same problem showed up for the tenth time, I stopped solving it by hand. That's when building software stopped being a skill and became a tool — a way to package a solution so it works while I sleep.",
  },
  {
    year: "Yumyoo",
    title: "The first real product",
    summary: "A food discovery idea born from watching people decide.",
    detail:
      "Watching friends spend twenty minutes deciding where to eat taught me more about product than any course. Yumyoo became my education in research, insight, and the gap between what people say and what they choose.",
  },
  {
    year: "Hearly",
    title: "The deepest problem yet",
    summary: "Voice, noise, and helping people be heard.",
    detail:
      "Hearly is the most ambitious chapter — real-time voice isolation that keeps your voice, filters the room, and turns background speech into text. It pulled together everything before it: observation, research, and engineering.",
  },
  {
    year: "Now",
    title: "Learning loops",
    summary: "Reinforcement learning, Swift, and compounding skills.",
    detail:
      "The current chapter is about widening the toolkit — teaching agents through trial and error, learning Swift by shipping, and treating my own growth like the systems I build: iterate, measure, improve.",
  },
];

export default function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.7", "end 0.6"],
  });
  const pathScale = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <section id="journey" className="relative py-32 md:py-44">
      <Container>
        <SectionHeader
          number="02 — Entrepreneurship"
          title="Not a timeline. A path that kept growing."
        />

        <div ref={ref} className="relative mt-20 md:mt-28">
          {/* The growing path */}
          <div
            aria-hidden
            className="absolute left-[7px] top-0 h-full w-px bg-line md:left-1/2"
          />
          <motion.div
            aria-hidden
            style={reduced ? undefined : { scaleY: pathScale }}
            className="absolute left-[7px] top-0 h-full w-px origin-top bg-foreground/60 md:left-1/2"
          />

          <ol className="space-y-20 md:space-y-32">
            {MILESTONES.map((m, i) => (
              <Milestone key={m.title} milestone={m} index={i} />
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}

function Milestone({
  milestone,
  index,
}: {
  milestone: (typeof MILESTONES)[number];
  index: number;
}) {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const left = index % 2 === 0;

  return (
    <motion.li
      initial={reduced ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-18% 0px" }}
      transition={{ duration: 0.9, ease: EASE }}
      className="relative pl-10 md:pl-0"
    >
      {/* Node */}
      <motion.span
        aria-hidden
        initial={reduced ? false : { scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: "-18% 0px" }}
        transition={{ duration: 0.5, delay: 0.3, ease: EASE }}
        className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border border-foreground/60 bg-background md:left-1/2 md:-translate-x-1/2"
      >
        <span className="absolute inset-[4px] rounded-full bg-foreground/70" />
      </motion.span>

      <div
        className={`md:w-[calc(50%-3rem)] ${
          left ? "md:mr-auto md:text-right" : "md:ml-auto"
        }`}
      >
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-faint">
          {milestone.year}
        </p>
        <button
          data-cursor
          onClick={() => setOpen((v) => !v)}
          className={`group mt-3 block w-full text-left ${
            left ? "md:text-right" : ""
          }`}
          aria-expanded={open}
        >
          <h3 className="font-serif text-2xl tracking-tight transition-colors duration-300 group-hover:text-accent md:text-3xl">
            {milestone.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {milestone.summary}
          </p>
          <span className="mt-3 inline-block font-mono text-[10px] uppercase tracking-[0.25em] text-faint transition-colors duration-300 group-hover:text-muted">
            {open ? "Close" : "Read more"}
          </span>
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={reduced ? false : { height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="overflow-hidden"
            >
              <p
                className={`border-line pt-4 text-sm leading-[1.8] text-muted/90 ${
                  left ? "md:border-r md:pr-5" : "md:border-l md:pl-5"
                }`}
              >
                {milestone.detail}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.li>
  );
}
