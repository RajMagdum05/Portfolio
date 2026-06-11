"use client";

import { useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { EASE } from "@/lib/motion";

/**
 * Navigation for a film, not a website:
 * a hairline timeline that quietly promises "this has an end",
 * and a single understated index for return visitors.
 * First-time visitors are never invited to skip ahead.
 */
const CHAPTERS = [
  { n: "01", label: "Opening", id: "opening" },
  { n: "02", label: "Meet Raj", id: "meet-raj" },
  { n: "03", label: "Learning to listen", id: "listening" },
  { n: "04", label: "Hearly", id: "hearly" },
  { n: "05", label: "Swift", id: "swift" },
  { n: "06", label: "Learning to learn", id: "learning" },
  { n: "07", label: "That includes me", id: "transformation" },
  { n: "08", label: "A conversation", id: "contact" },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const timeline = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  const goTo = (id: string) => {
    setIsOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* The film's timeline */}
      <motion.div
        aria-hidden
        style={reduced ? undefined : { scaleX: timeline }}
        className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-foreground/40"
      />

      {/* Monogram — quiet way home */}
      <button
        onClick={() => goTo("opening")}
        aria-label="Back to the beginning"
        className="fixed left-5 top-4 z-50 font-serif text-lg tracking-tight text-foreground/70 transition-colors duration-300 hover:text-foreground md:left-8 md:top-6"
      >
        RM
      </button>

      {/* Index trigger */}
      <button
        onClick={() => setIsOpen(true)}
        aria-label="Open chapter index"
        className="fixed right-5 top-4 z-50 rounded-full border border-line bg-background/60 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted backdrop-blur-md transition-colors duration-300 hover:text-foreground md:right-8 md:top-6"
      >
        Index
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[60] flex flex-col justify-center overflow-y-auto bg-background/95 px-8 backdrop-blur-xl"
          >
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close chapter index"
              className="fixed right-5 top-4 z-[61] rounded-full border border-line px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted transition-colors duration-300 hover:text-foreground md:right-8 md:top-6"
            >
              Close
            </button>

            <nav className="mx-auto w-full max-w-xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-soft">
                Chapters
              </p>
              <ol className="mt-6">
                {CHAPTERS.map((c, i) => (
                  <motion.li
                    key={c.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: 0.04 * i, duration: 0.5, ease: EASE }}
                  >
                    <button
                      onClick={() => goTo(c.id)}
                      className="group flex w-full items-baseline justify-between gap-6 border-b border-line py-4 text-left"
                    >
                      <span className="font-serif text-2xl leading-tight text-muted transition-colors duration-300 group-hover:text-foreground md:text-3xl">
                        {c.label}
                      </span>
                      <span className="font-mono text-[11px] text-soft">
                        {c.n}
                      </span>
                    </button>
                  </motion.li>
                ))}
              </ol>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
