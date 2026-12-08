"use client";

import { motion } from "motion/react";
import { useLienneShowcaseViewModel } from "./viewmodel";
import { showcase, texture, brand, logo, wordmark, tagline } from "./style.css";

export function LienneShowcase() {
  const { content, reduceMotion } = useLienneShowcaseViewModel();

  return (
    <div
      className={showcase}
      role="img"
      aria-label={`${content.name} — ${content.tagline}`}
    >
      <span className={texture} aria-hidden="true" />
      <motion.div
        className={brand}
        data-reveal
        initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <svg
          viewBox="0 0 1080 1080"
          className={logo}
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M 684 232 L 851 298 Q 814 382 755 483 Q 691 567 628 632 Q 556 692 459 754 Q 358 802 274 831 L 221 660 Q 317 624 382 591 Q 441 553 511 495 Q 561 442 612 373 Q 654 300 684 232 Z" />
        </svg>
        <span className={wordmark}>{content.name}</span>
        <p className={tagline}>{content.tagline}</p>
      </motion.div>
    </div>
  );
}
