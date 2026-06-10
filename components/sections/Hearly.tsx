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
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Sticky scene in three beats, driven by scroll:
 *  1. A room full of voices — yours in the center, others around it.
 *  2. The other voices flatten and fade: filtered out.
 *  3. What they said doesn't vanish — it appears as text.
 */
export default function Hearly() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // Beat 2: other voices fade and flatten
  const othersOpacity = useTransform(scrollYProgress, [0.25, 0.45], [1, 0.12]);
  const othersScaleY = useTransform(scrollYProgress, [0.25, 0.45], [1, 0.08]);
  // Beat 3: transcript appears
  const captionOpacity = useTransform(scrollYProgress, [0.55, 0.7], [0, 1]);
  const captionY = useTransform(scrollYProgress, [0.55, 0.7], [16, 0]);
  // Stage captions
  const stage1 = useTransform(scrollYProgress, [0, 0.2, 0.3], [1, 1, 0]);
  const stage2 = useTransform(scrollYProgress, [0.3, 0.42, 0.52, 0.6], [0, 1, 1, 0]);
  const stage3 = useTransform(scrollYProgress, [0.6, 0.72], [0, 1]);

  return (
    <section className="relative" id="hearly">
      <div className="pt-32 md:pt-44">
        <Container>
          <SectionHeader
            number="04 — Hearly"
            title="In a loud room, your voice should still be yours."
          />
        </Container>
      </div>

      {/* The sticky visualization */}
      <div ref={ref} className="relative h-[320vh]">
        <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden px-6">
          <div className="flex items-end gap-[6px] md:gap-2" aria-hidden>
            <VoiceCluster
              count={9}
              dim
              opacity={reduced ? undefined : othersOpacity}
              scaleY={reduced ? undefined : othersScaleY}
            />
            <VoiceCluster count={13} />
            <VoiceCluster
              count={9}
              dim
              opacity={reduced ? undefined : othersOpacity}
              scaleY={reduced ? undefined : othersScaleY}
            />
          </div>

          {/* Background speech rendered as text */}
          <motion.div
            style={
              reduced
                ? undefined
                : { opacity: captionOpacity, y: captionY }
            }
            className="mt-12 max-w-md text-center"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-faint">
              Background speech → text
            </p>
            <p className="mt-3 rounded-lg border border-line bg-[#0a0a09] px-5 py-3 font-mono text-xs leading-relaxed text-muted">
              &ldquo;…meeting moved to four&rdquo; · &ldquo;…has anyone seen
              the charger&rdquo; · &ldquo;…it&apos;s starting to rain&rdquo;
            </p>
          </motion.div>

          {/* Beat captions */}
          <div className="absolute bottom-12 h-6 w-full text-center">
            <Caption style={reduced ? undefined : { opacity: stage1 }}>
              A room full of voices. Yours is the bright one.
            </Caption>
            <Caption style={reduced ? undefined : { opacity: stage2 }}>
              Hearly filters the voices around you. Yours stays.
            </Caption>
            <Caption style={reduced ? undefined : { opacity: stage3 }}>
              Nothing is lost — nearby speech becomes text.
            </Caption>
          </div>
        </div>
      </div>

      <Roadmap />
    </section>
  );
}

function Caption({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: React.ComponentProps<typeof motion.p>["style"];
}) {
  return (
    <motion.p
      style={style}
      className="absolute inset-x-0 font-mono text-[11px] uppercase tracking-[0.3em] text-muted"
    >
      {children}
    </motion.p>
  );
}

const HEIGHTS = [22, 38, 56, 74, 88, 96, 88, 74, 56, 38, 22, 46, 64];

function VoiceCluster({
  count,
  dim,
  opacity,
  scaleY,
}: {
  count: number;
  dim?: boolean;
  opacity?: MotionValue<number>;
  scaleY?: MotionValue<number>;
}) {
  return (
    <motion.div
      style={{ opacity, scaleY }}
      className="flex origin-bottom items-end gap-[6px] md:gap-2"
    >
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          className={`voice-bar w-[3px] rounded-full md:w-1 ${
            dim ? "bg-foreground/25" : "bg-foreground/90"
          }`}
          style={{
            height: HEIGHTS[i % HEIGHTS.length] * (dim ? 0.7 : 1),
            animationDelay: `${(i * 137) % 900}ms`,
            animationDuration: `${900 + ((i * 211) % 500)}ms`,
          }}
        />
      ))}
    </motion.div>
  );
}

const VERSIONS = [
  {
    tag: "V1",
    title: "Isolate",
    text: "Real-time separation: your voice passes through, the room is filtered out.",
  },
  {
    tag: "V1.5",
    title: "Transcribe",
    text: "Filtered speech isn't discarded — nearby conversation appears as live text.",
  },
  {
    tag: "V2",
    title: "Understand",
    text: "Context-aware hearing: surfacing what matters from the room, when it matters.",
  },
];

function Roadmap() {
  return (
    <div className="pb-32 md:pb-44">
      <Container size="wide">
        <Reveal as="p" className="font-mono text-[11px] uppercase tracking-[0.3em] text-faint">
          Roadmap
        </Reveal>
        <div className="relative mt-12 grid gap-12 md:grid-cols-3 md:gap-8">
          {/* Connecting line draws across on reveal */}
          <motion.span
            aria-hidden
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-15% 0px" }}
            transition={{ duration: 1.6, ease: EASE }}
            className="absolute -top-4 hidden h-px w-full origin-left bg-foreground/20 md:block"
          />
          {VERSIONS.map((v, i) => (
            <Reveal key={v.tag} delay={0.15 * i}>
              <p className="font-serif text-4xl text-foreground/30">{v.tag}</p>
              <h3 className="mt-4 font-serif text-xl tracking-tight">
                {v.title}
              </h3>
              <p className="mt-3 text-sm leading-[1.8] text-muted">{v.text}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </div>
  );
}
