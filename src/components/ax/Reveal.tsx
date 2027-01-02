"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/* Rises into place once, the first time it scrolls into view. */
export default function Reveal({
  children,
  delay = 0,
  as = "div",
  className,
}: {
  children: ReactNode;
  delay?: number;
  as?: "div" | "li";
  className?: string;
}) {
  const Tag = as === "li" ? motion.li : motion.div;
  return (
    <Tag
      className={className}
      data-reveal=""
      initial={false}
      whileInView={{ opacity: [0.6, 1], y: [16, 0] }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}
