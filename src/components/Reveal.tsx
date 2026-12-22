"use client";

import { MotionConfig, motion } from "motion/react";
import type { ReactNode } from "react";

type Props = { children: ReactNode; delay?: number; className?: string; as?: "div" | "li" | "section" | "article" };

// Same initial style on server and client (no hydration mismatch). For reduced-motion
// visitors, MotionConfig skips the slide and the card simply fades in.
export default function Reveal({ children, delay = 0, className, as = "div" }: Props) {
  const M = motion[as];
  return (
    <MotionConfig reducedMotion="user">
      <M
        className={className}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-6% 0px" }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay }}
      >
        {children}
      </M>
    </MotionConfig>
  );
}
