"use client";

import Reveal from "@/components/Reveal";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";

const PAGES = [
  {
    no: "Page 01",
    note: "Day one. Optionals everywhere. The compiler refuses to let me make the mistakes I usually make. Annoying, then humbling, then — appreciated.",
  },
  {
    no: "Page 02",
    note: "SwiftUI clicks when I stop fighting it. Describe the state, let the view follow. Same lesson as product work: stop forcing, start observing.",
  },
  {
    no: "Page 03",
    note: "First real screen running on my own phone. It's rough. It's mine. Shipping something small beats reading something big.",
  },
  {
    no: "Page 04",
    note: "Rebuilt the whole layout in an evening — the second time you build something is when you actually learn it. Keeping this habit.",
  },
];

export default function Swift() {
  return (
    <section id="swift" className="relative py-32 md:py-44">
      <Container>
        <SectionHeader
          number="06 — Swift"
          title="Pages from a builder's notebook."
          description="Not documentation — field notes. Learning Swift the only way I know how to learn anything: by building something real and writing down what surprised me."
        />

        <div className="mt-20 space-y-10 md:mt-28">
          {PAGES.map((p, i) => (
            <Reveal key={p.no} delay={0.05 * i}>
              <div
                className={`max-w-xl rounded-lg border border-line bg-[#0a0a09] p-7 md:p-9 ${
                  i % 2 === 1 ? "md:ml-auto" : ""
                }`}
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-faint">
                  {p.no}
                </p>
                <p className="mt-4 font-serif text-lg leading-[1.7] text-foreground/85 md:text-xl">
                  {p.note}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
