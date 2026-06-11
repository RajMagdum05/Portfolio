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
import ProjectHeader from "@/components/ProjectHeader";
import SpreadDeck from "@/components/SpreadDeck";
import Container from "@/components/ui/Container";

export type HearlyAssets = {
  preview: boolean;
  settings: boolean;
  training: boolean;
  empty: boolean;
};

/**
 * Chapter 04 — Hearly. The flagship story.
 * The visitor experiences the problem before ever seeing the product:
 * silence → the moment → the insight → the reveal → the transformation.
 * Screenshots arrive only after the idea is understood.
 */
export default function Hearly({ assets }: { assets: HearlyAssets }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  return (
    <section id="hearly" className="relative">
      {/* The five staged scenes, scroll-paced.
          Reduced-motion readers get the same words sequentially instead. */}
      {reduced ? (
        <MobileStory />
      ) : (
        <>
          <div ref={ref} className="relative hidden h-[420vh] md:block">
            <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden px-6">
              <SceneQuestion progress={scrollYProgress} />
              <SceneMoment progress={scrollYProgress} />
              <SceneInsight progress={scrollYProgress} />
              <SceneReveal progress={scrollYProgress} />
              <SceneTransformation progress={scrollYProgress} />
            </div>
          </div>
          <div className="md:hidden">
            <MobileStory />
          </div>
        </>
      )}

      {/* Scene 6 — artifacts, only now */}
      <Container size="wide" className="pt-24 md:pt-8">
        <ProjectHeader
          eyebrow="04 — Flagship project · Browser extension"
          name="Hearly"
          tagline="Cut the noise. Keep the talk."
        />
        <Reveal className="mt-14">
          <Artifact
            src="/hearly_preview.png"
            alt="Hearly — extension interface"
            exists={assets.preview}
            aspect="aspect-video"
            sizes="(max-width: 768px) 92vw, 1024px"
          />
        </Reveal>
        <div className="mt-4">
          <SpreadDeck
            cardClassName="w-[min(60vw,230px)] md:w-[280px]"
            height="h-[400px] md:h-[460px]"
          >
            {(
              [
                ["training", "Training Hearly to recognize one voice"],
                ["settings", "Hearly settings — voice profile enrolled"],
                ["empty", "Before enrollment — Hearly waiting to listen"],
              ] as const
            ).map(([key, alt]) => (
              <Artifact
                key={key}
                src={`/hearly/${key}.png`}
                alt={alt}
                exists={assets[key]}
                aspect="aspect-[4/5]"
                sizes="(max-width: 768px) 60vw, 280px"
                className="shadow-[0_20px_50px_-24px_rgba(28,25,23,0.35)]"
              />
            ))}
          </SpreadDeck>
        </div>
      </Container>

      {/* Reflection */}
      <Container size="narrow" className="py-32 text-center md:py-44">
        <Reveal as="p" className="font-serif text-2xl leading-[1.4] tracking-tight md:text-3xl">
          Hearly wasn&apos;t built to demonstrate technology.
        </Reveal>
        <Reveal as="p" delay={0.25} className="mt-6 font-serif text-2xl italic leading-[1.4] tracking-tight text-foreground/85 md:text-3xl">
          It was built because one ordinary moment deserved a better
          experience.
        </Reveal>
      </Container>
    </section>
  );
}

/* ————— staged scenes ————— */

function useWindow(
  progress: MotionValue<number>,
  fadeIn: [number, number],
  fadeOut?: [number, number]
) {
  return useTransform(
    progress,
    fadeOut ? [...fadeIn, ...fadeOut] : fadeIn,
    fadeOut ? [0, 1, 1, 0] : [0, 1]
  );
}

function Stage({
  opacity,
  children,
  className = "",
}: {
  opacity: MotionValue<number>;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      style={{ opacity }}
      className={`absolute inset-0 flex flex-col items-center justify-center px-6 text-center ${className}`}
    >
      {children}
    </motion.div>
  );
}

function SceneQuestion({ progress }: { progress: MotionValue<number> }) {
  const opacity = useWindow(progress, [0.01, 0.06], [0.13, 0.17]);
  return (
    <Stage opacity={opacity}>
      <p className="mb-12 font-mono text-[11px] uppercase tracking-[0.35em] text-soft">
        04 — The flagship story
      </p>
      <Waveform />
      <p className="mt-10 font-serif text-3xl leading-[1.2] tracking-tight md:text-4xl">
        It started with a question.
      </p>
    </Stage>
  );
}

function SceneMoment({ progress }: { progress: MotionValue<number> }) {
  const opacity = useWindow(progress, [0.19, 0.23], [0.33, 0.37]);
  const lineTwo = useWindow(progress, [0.26, 0.3]);
  return (
    <Stage opacity={opacity}>
      <p className="max-w-2xl font-serif text-3xl leading-[1.25] tracking-tight md:text-5xl">
        During an online meeting, someone outside the room spoke to me.
      </p>
      <motion.p
        style={{ opacity: lineTwo }}
        className="mt-10 max-w-2xl font-serif text-3xl italic leading-[1.25] tracking-tight text-foreground/85 md:text-5xl"
      >
        Everyone on the call heard it.
      </motion.p>
    </Stage>
  );
}

function SceneInsight({ progress }: { progress: MotionValue<number> }) {
  const opacity = useWindow(progress, [0.39, 0.43], [0.53, 0.57]);
  return (
    <Stage opacity={opacity}>
      <p className="max-w-3xl font-serif text-3xl leading-[1.3] tracking-tight md:text-5xl">
        What if meeting software understood{" "}
        <em className="text-accent">who should be heard</em> — not just what
        is heard?
      </p>
    </Stage>
  );
}

function SceneReveal({ progress }: { progress: MotionValue<number> }) {
  const opacity = useWindow(progress, [0.59, 0.63], [0.71, 0.75]);
  return (
    <Stage opacity={opacity}>
      <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-soft">
        A browser extension
      </p>
      <p className="mt-6 font-serif font-bold text-6xl tracking-[-0.02em] md:text-8xl">
        Hearly
      </p>
      <p className="mt-6 text-[16px] leading-[1.7] text-muted">
        Cut the noise. Keep the talk.
      </p>
    </Stage>
  );
}

function SceneTransformation({ progress }: { progress: MotionValue<number> }) {
  const opacity = useWindow(progress, [0.77, 0.81]);
  // The signature moment: nearby voices flatten into readable text.
  const othersScaleY = useTransform(progress, [0.84, 0.92], [1, 0.07]);
  const othersOpacity = useTransform(progress, [0.84, 0.92], [1, 0.15]);
  const chipOpacity = useTransform(progress, [0.9, 0.96], [0, 1]);
  const chipY = useTransform(progress, [0.9, 0.96], [14, 0]);

  return (
    <Stage opacity={opacity}>
      <div className="flex items-end gap-2" aria-hidden>
        <VoiceCluster
          count={9}
          dim
          opacity={othersOpacity}
          scaleY={othersScaleY}
        />
        <VoiceCluster count={13} />
        <VoiceCluster
          count={9}
          dim
          opacity={othersOpacity}
          scaleY={othersScaleY}
        />
      </div>

      <motion.div
        style={{ opacity: chipOpacity, y: chipY }}
        className="mt-12 max-w-md"
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-soft">
          Nearby conversation → text
        </p>
        <p className="mt-3 rounded-xl border border-line bg-surface px-5 py-3 font-mono text-[13px] leading-relaxed text-muted">
          &ldquo;…the meeting moved to four&rdquo;
        </p>
      </motion.div>

      <p className="mt-12 max-w-md text-[15px] leading-[1.7] text-muted">
        Your voice carries the meeting. Nearby voices become quiet text —
        nothing broadcast, nothing missed.
      </p>
    </Stage>
  );
}

/* ————— mobile sequential story ————— */

function MobileStory() {
  return (
    <div className="space-y-36 px-6 py-32 text-center">
      <Reveal>
        <div className="flex justify-center">
          <Waveform />
        </div>
        <p className="mt-8 font-serif text-3xl leading-[1.2] tracking-tight">
          It started with a question.
        </p>
      </Reveal>
      <Reveal>
        <p className="mx-auto max-w-md font-serif text-3xl leading-[1.25] tracking-tight">
          During an online meeting, someone outside the room spoke to me.
        </p>
        <p className="mx-auto mt-6 max-w-md font-serif text-3xl italic leading-[1.25] text-foreground/85">
          Everyone on the call heard it.
        </p>
      </Reveal>
      <Reveal>
        <p className="mx-auto max-w-md font-serif text-3xl leading-[1.3] tracking-tight">
          What if meeting software understood{" "}
          <em className="text-accent">who should be heard</em> — not just
          what is heard?
        </p>
      </Reveal>
      <Reveal>
        <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-soft">
          A browser extension
        </p>
        <p className="mt-5 font-serif text-6xl tracking-[-0.02em]">Hearly</p>
        <p className="mt-5 text-[16px] text-muted">
          Cut the noise. Keep the talk.
        </p>
      </Reveal>
      <Reveal>
        <p className="mx-auto max-w-md text-[15px] leading-[1.7] text-muted">
          Your voice carries the meeting. Nearby voices become quiet text —
          nothing broadcast, nothing missed.
        </p>
      </Reveal>
    </div>
  );
}

/* ————— shared visuals ————— */

const HEIGHTS = [22, 38, 56, 74, 88, 96, 88, 74, 56, 38, 22, 46, 64];

function Waveform() {
  return (
    <div className="flex items-end gap-[5px]" aria-hidden>
      {HEIGHTS.slice(0, 9).map((h, i) => (
        <span
          key={i}
          className="voice-bar w-[3px] rounded-full bg-foreground/70"
          style={{
            height: h * 0.5,
            animationDelay: `${(i * 137) % 900}ms`,
            animationDuration: `${900 + ((i * 211) % 500)}ms`,
          }}
        />
      ))}
    </div>
  );
}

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
            dim ? "bg-foreground/30" : "bg-foreground/90"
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
