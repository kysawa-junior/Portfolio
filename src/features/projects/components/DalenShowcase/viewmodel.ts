"use client";

import { useReducedMotion } from "motion/react";
import { dalenShowcaseModel } from "./model";

export function useDalenShowcaseViewModel() {
  const reduceMotion = useReducedMotion();

  return {
    content: dalenShowcaseModel,
    reduceMotion,
  };
}
