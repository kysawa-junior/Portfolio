"use client";

import { useReducedMotion } from "motion/react";
import { saaeShowcaseModel } from "./model";

export function useSaaeShowcaseViewModel() {
  const reduceMotion = useReducedMotion();

  return {
    content: saaeShowcaseModel,
    reduceMotion,
  };
}
