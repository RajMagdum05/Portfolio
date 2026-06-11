"use client";

import Image from "next/image";
import Reveal from "@/components/Reveal";
import Container from "@/components/ui/Container";

/**
 * Chapter 05 — Swift. Deliberately the shortest chapter.
 * Not a showcase — an honest, present-tense note about learning
 * the platform Raj admires most. Real screens drop into the frame
 * the moment they exist; until then the frame tells the truth.
 */
export default function Swift({ screens }: { screens: string[] }) {
  return (
    <section id="swift" className="relative py-40 md:py-56">
      <Container className="text-center">
        <Reveal as="p" className="font-mono text-[11px] uppercase tracking-[0.3em] text-soft">
          05 — Now learning
        </Reveal>
        <Reveal as="h2" delay={0.1} className="mt-8 font-serif text-3xl leading-[1.12] tracking-tight md:text-5xl">
          Right now, I&apos;m learning to build for the platform I admire
          most.
        </Reveal>
        <Reveal as="p" delay={0.2} className="mx-auto mt-6 max-w-md text-[16px] leading-[1.8] text-muted">
          Exploring Swift and the Apple ecosystem — learning by building,
          one screen at a time.
        </Reveal>

        <Reveal delay={0.3} className="mt-20 flex justify-center">
          <DeviceFrame screens={screens} />
        </Reveal>

        <Reveal as="p" delay={0.2} className="mx-auto mt-20 max-w-lg font-serif text-xl italic leading-[1.5] text-foreground/85 md:text-2xl">
          Every new platform is another opportunity to understand how
          people interact with technology.
        </Reveal>
      </Container>
    </section>
  );
}

function DeviceFrame({ screens }: { screens: string[] }) {
  return (
    <div className="relative aspect-[9/19] w-[min(68vw,280px)] overflow-hidden rounded-[2.6rem] border-[3px] border-foreground/80 bg-surface shadow-[0_24px_60px_-30px_rgba(28,25,23,0.35)]">
      {/* notch */}
      <span
        aria-hidden
        className="absolute left-1/2 top-3 z-10 h-[18px] w-[84px] -translate-x-1/2 rounded-full bg-foreground/80"
      />
      {screens.length > 0 ? (
        <Image
          src={screens[0]}
          alt="The app in progress — first screens"
          fill
          sizes="280px"
          className="object-cover"
        />
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-4 px-8 text-center">
          <span className="block h-px w-10 bg-foreground/20" aria-hidden />
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-soft">
            In progress
          </p>
          <p className="text-[13px] leading-[1.7] text-muted">
            First build running in the simulator. Real screens will live
            here soon.
          </p>
        </div>
      )}
    </div>
  );
}
