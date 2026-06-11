import Reveal from "@/components/Reveal";

/**
 * Every project opens the same way: a quiet mini-heading first,
 * then the project's name — large, dark, unmistakable.
 */
export default function ProjectHeader({
  eyebrow,
  name,
  tagline,
}: {
  eyebrow: string;
  name: string;
  tagline?: string;
}) {
  return (
    <div className="text-center">
      <Reveal
        as="p"
        className="font-mono text-[11px] uppercase tracking-[0.35em] text-soft"
      >
        {eyebrow}
      </Reveal>
      <Reveal
        as="h2"
        delay={0.1}
        className="mt-5 font-serif font-bold text-[clamp(2.8rem,7.5vw,5.5rem)] leading-[0.95] tracking-[-0.02em] text-foreground"
      >
        {name}
      </Reveal>
      {tagline && (
        <Reveal
          as="p"
          delay={0.2}
          className="mx-auto mt-6 max-w-md font-serif text-xl italic leading-[1.4] text-muted md:text-2xl"
        >
          {tagline}
        </Reveal>
      )}
    </div>
  );
}
