import React from "react";
import Reveal from "@/components/Reveal";

interface SectionHeaderProps {
  number?: string;
  title: string;
  description?: string;
  className?: string;
  titleAs?: "h1" | "h2" | "h3";
}

export default function SectionHeader({
  number,
  title,
  description,
  className = "",
  titleAs = "h2",
}: SectionHeaderProps) {
  return (
    <div className={`mb-12 md:mb-16 ${className}`}>
      {number && (
        <Reveal
          as="p"
          className="font-mono text-[11px] uppercase tracking-[0.35em] text-muted"
        >
          {number}
        </Reveal>
      )}
      <Reveal
        as={titleAs}
        delay={0.1}
        className="mt-6 font-serif text-3xl leading-snug tracking-tight md:text-5xl"
      >
        {title}
      </Reveal>
      {description && (
        <Reveal
          as="p"
          delay={0.2}
          className="mt-6 max-w-xl text-[15px] leading-[1.8] text-muted"
        >
          {description}
        </Reveal>
      )}
    </div>
  );
}
