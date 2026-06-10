"use client";

import Reveal from "@/components/Reveal";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";

const OBSERVATIONS = [
  {
    label: "Discovery",
    text: "Groups of friends spending twenty minutes deciding where to eat — then defaulting to the same place as last week.",
  },
  {
    label: "Research",
    text: "Dozens of conversations revealed the pattern: nobody lacked options. They lacked confidence that an unfamiliar choice would be worth it.",
  },
  {
    label: "Insight",
    text: "Food discovery isn't a search problem. It's a trust problem. People don't want more restaurants — they want fewer, vouched for by taste they recognize.",
  },
];

export default function Yumyoo() {
  return (
    <section id="yumyoo" className="relative py-32 md:py-44">
      <Container>
        <SectionHeader
          number="03 — Yumyoo"
          title="Before there was a product, there was a table of indecisive friends."
        />

        {/* Observations first — the solution is earned, not announced */}
        <div className="mt-20 space-y-16 md:mt-28 md:space-y-24">
          {OBSERVATIONS.map((o, i) => (
            <Reveal key={o.label} delay={0.05 * i}>
              <div className="grid gap-4 md:grid-cols-[140px_1fr] md:gap-12">
                <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-faint md:pt-2">
                  {o.label}
                </p>
                <p className="max-w-xl font-serif text-xl leading-[1.6] text-foreground/90 md:text-2xl">
                  {o.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* The product, revealed last */}
        <Reveal className="mt-24 md:mt-36">
          <div className="rounded-xl border border-line bg-[#0a0a09] p-8 md:p-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-faint">
              Product
            </p>
            <h3 className="mt-5 font-serif text-2xl tracking-tight md:text-3xl">
              Yumyoo — discovery built on taste you trust.
            </h3>
            <p className="mt-5 max-w-xl text-[15px] leading-[1.8] text-muted">
              Instead of ranking every restaurant in the city, Yumyoo narrows
              the world to recommendations from people whose taste matches
              yours. Fewer options, higher confidence, faster decisions — the
              product is shaped exactly like the problem.
            </p>
            <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.25em] text-faint">
              What it taught me: research before features, always.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
