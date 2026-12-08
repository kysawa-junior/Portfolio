"use client";

import { useReducedMotion } from "motion/react";
import { lienneShowcaseModel } from "./model";

export function useLienneShowcaseViewModel() {
  const reduceMotion = useReducedMotion();

  return {
    content: lienneShowcaseModel,
    reduceMotion,
  };
}
