"use client";

import { useReducedMotion } from "motion/react";
import { dalenShowcaseFullModel } from "./model";

export function useDalenShowcaseFullViewModel() {
  const reduceMotion = useReducedMotion();

  return {
    content: dalenShowcaseFullModel,
    reduceMotion,
  };
}
