"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useDoravaShowcaseViewModel } from "./viewmodel";
import { showcase, logo } from "./style.css";

export function DoravaShowcase() {
  const { content, reduceMotion } = useDoravaShowcaseViewModel();

  return (
    <div className={showcase} role="img" aria-label={content.logoLabel}>
      <motion.div
        data-reveal
        initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.9 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <Image
          src="/dorava-logo.svg"
          alt=""
          width={1738}
          height={1730}
          unoptimized
          className={logo}
        />
      </motion.div>
    </div>
  );
}
