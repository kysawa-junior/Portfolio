"use client";

import { useReducedMotion } from "motion/react";
import { lienneShowcaseFullModel } from "./model";

export function useLienneShowcaseFullViewModel() {
  const reduceMotion = useReducedMotion();

  return {
    content: lienneShowcaseFullModel,
    reduceMotion,
  };
}
