"use client";

import { useReducedMotion } from "motion/react";
import { saaeShowcaseFullModel } from "./model";

export function useSaaeShowcaseFullViewModel() {
  const reduceMotion = useReducedMotion();

  return {
    content: saaeShowcaseFullModel,
    reduceMotion,
  };
}
