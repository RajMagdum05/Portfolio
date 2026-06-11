"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";

/* Stacked like a deck of photographs, the three cards fan apart
   as the visitor arrives — one artifact becoming three. */
const ROTATIONS = [-7, 0, 7];

export default function SpreadDeck({
  children,
  cardClassName = "w-[min(52vw,200px)] md:w-[240px]",
  height = "h-[440px] md:h-[540px]",
}: {
  children: [React.ReactNode, React.ReactNode, React.ReactNode];
  cardClassName?: string;
  height?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [narrow, setNarrow] = useState(false);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.92", "start 0.38"],
  });

  // The full fan needs horizontal room; phones get the calm stack.
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setNarrow(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  if (reduced || narrow) {
    return (
      <div className="flex flex-wrap items-center justify-center gap-6">
        {children.map((child, i) => (
          <div key={i} className={cardClassName}>
            {child}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={`relative flex items-center justify-center ${height}`}
    >
      {children.map((child, i) => (
        <Card key={i} index={i} progress={scrollYProgress} className={cardClassName}>
          {child}
        </Card>
      ))}
    </div>
  );
}

function Card({
  index,
  progress,
  className,
  children,
}: {
  index: number;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  className: string;
  children: React.ReactNode;
}) {
  const side = index - 1; // -1 | 0 | 1
  const x = useTransform(progress, [0, 1], ["0%", `${side * 112}%`]);
  const rotate = useTransform(progress, [0, 1], [ROTATIONS[index], 0]);
  const y = useTransform(progress, [0, 1], [index === 1 ? 0 : 10, 0]);

  return (
    <motion.div
      style={{ x, rotate, y, zIndex: index === 1 ? 3 : 1 }}
      className={`absolute ${className}`}
    >
      {children}
    </motion.div>
  );
}
