"use client";

import { MotionConfig } from "framer-motion";

/**
 * reducedMotion="user": when the OS asks for reduced motion, Framer Motion drops transform/layout
 * animations and keeps only opacity fades — exactly the behaviour the design brief asks for.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
