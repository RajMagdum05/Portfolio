"use client";

import Image from "next/image";

/**
 * A real photograph or screenshot, presented as a documentary artifact.
 * If the file hasn't been provided yet, renders an intentional,
 * quietly-labeled placeholder — never a fabricated visual.
 */
export default function Artifact({
  src,
  alt,
  exists,
  aspect = "aspect-[4/3]",
  sizes = "(max-width: 768px) 90vw, 480px",
  className = "",
  imgClassName = "",
  preload = false,
}: {
  src: string;
  alt: string;
  exists: boolean;
  aspect?: string;
  sizes?: string;
  className?: string;
  imgClassName?: string;
  preload?: boolean;
}) {
  if (!exists) {
    return (
      <figure
        className={`relative overflow-hidden rounded-2xl border border-line bg-surface ${aspect} ${className}`}
      >
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
          <span className="block h-px w-10 bg-foreground/20" aria-hidden />
          <figcaption className="font-mono text-[11px] uppercase tracking-[0.2em] text-soft">
            {alt}
          </figcaption>
        </div>
      </figure>
    );
  }

  return (
    <figure
      className={`relative overflow-hidden rounded-2xl border border-line bg-surface ${aspect} ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        preload={preload}
        className={`object-cover ${imgClassName}`}
      />
    </figure>
  );
}
