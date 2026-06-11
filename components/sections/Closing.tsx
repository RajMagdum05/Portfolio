"use client";

import Reveal from "@/components/Reveal";
import Container from "@/components/ui/Container";

const LINKS: { label: string; href: string | null }[] = [
  { label: "Email", href: "mailto:rehansanadi007@gmail.com" },
  { label: "GitHub", href: "https://github.com/RajMagdum05" },
  { label: "LinkedIn", href: null },
  { label: "Instagram", href: null },
  { label: "Resume", href: null },
];

/**
 * Chapters 08–10 — the final scene.
 * A quiet invitation, the closing frame, and the last thought.
 * No CTAs. No marketing. The film simply ends.
 */
export default function Closing() {
  return (
    <section id="contact" className="relative">
      {/* Scene 1 — reflection */}
      <Container size="narrow" className="pt-44 text-center md:pt-64">
        <Reveal as="h2" className="font-serif text-3xl leading-[1.15] tracking-tight md:text-5xl">
          Every meaningful project begins with a conversation.
        </Reveal>
        <Reveal as="p" delay={0.25} className="mx-auto mt-8 max-w-md text-[16px] leading-[1.8] text-muted">
          If something here resonated with you, I&apos;d love to connect.
        </Reveal>
      </Container>

      {/* Scene 2 — contact methods */}
      <Container className="mt-20 md:mt-28">
        <Reveal>
          <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-5">
            {LINKS.map((l) => (
              <li key={l.label}>
                {l.href ? (
                  <a
                    href={l.href}
                    target={l.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noreferrer"
                    className="group font-mono text-[12px] uppercase tracking-[0.25em] text-foreground/80 transition-colors duration-300 hover:text-foreground"
                  >
                    {l.label}
                    <span className="mt-1 block h-px w-full origin-left scale-x-0 bg-foreground/60 transition-transform duration-300 group-hover:scale-x-100" />
                  </a>
                ) : (
                  <span
                    title="Coming soon"
                    className="cursor-default font-mono text-[12px] uppercase tracking-[0.25em] text-soft"
                  >
                    {l.label}
                    <span className="ml-2 align-super text-[9px] tracking-normal">
                      soon
                    </span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>

      {/* Scene 3 — the closing frame */}
      <div className="flex min-h-[70vh] items-center justify-center overflow-hidden px-2 pt-24 md:min-h-[85vh]">
        <Reveal>
          <p className="whitespace-nowrap text-center font-serif text-[clamp(3.2rem,12.5vw,11.5rem)] leading-none tracking-[-0.02em]">
            RAJ MAGDUM
          </p>
        </Reveal>
      </div>

      {/* Scene 4 — the last thought */}
      <Container size="narrow" className="pb-10 text-center">
        <Reveal as="p" delay={0.2} className="font-serif text-lg italic leading-[1.5] text-muted md:text-xl">
          It all started with paying attention.
        </Reveal>
      </Container>

      {/* Footer metadata — never competing with the signature */}
      <footer className="px-6 pb-10 pt-20">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-2 text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-soft">
            Product Builder · AI Explorer · Aspiring Apple Developer
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-soft">
            Kolhapur, Maharashtra, India
          </p>
          <p className="mt-2 font-mono text-[11px] text-soft">
            © {new Date().getFullYear()} Raj Magdum
          </p>
        </div>
      </footer>
    </section>
  );
}
