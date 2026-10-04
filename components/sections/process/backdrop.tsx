"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

/**
 * The paper the method is set on: a field of dots that drifts a little slower
 * than the page, and a pool of light under the stage so the card it holds
 * reads as lifted rather than pasted on. Transforms only.
 */
export function ProcessBackdrop() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 90]);
  const pool = useTransform(scrollYProgress, [0, 0.5, 1], [0.35, 0.75, 0.35]);

  return (
    <div ref={ref} aria-hidden className="absolute inset-0">
      <motion.div style={{ y }} className="bg-dots absolute inset-x-0 top-0 h-[32rem] [mask-image:linear-gradient(to_bottom,black,transparent)] will-change-transform" />
      <motion.div
        style={{ opacity: pool }}
        className="absolute inset-x-0 top-1/4 h-[60svh] bg-[radial-gradient(60%_50%_at_50%_50%,#ffffff,transparent_70%)] will-change-[opacity]"
      />
    </div>
  );
}
