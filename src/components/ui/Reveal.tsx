"use client";

import { motion } from "framer-motion";

const tags = {
  div: motion.div,
  section: motion.section,
  li: motion.li,
  article: motion.article,
} as const;

/** Gentle fade-up, once, as the element scrolls into view. Opacity-only under reduced motion. */
export function Reveal({
  as = "div",
  className,
  delay = 0,
  children,
}: {
  as?: keyof typeof tags;
  className?: string;
  /** Delay in ms, for staggering items in a grid. */
  delay?: number;
  children: React.ReactNode;
}) {
  const Tag = tags[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: delay / 1000 }}
    >
      {children}
    </Tag>
  );
}
