"use client";

import { useReducedMotion } from "motion/react";
import { doravaShowcaseModel } from "./model";

export function useDoravaShowcaseViewModel() {
  const reduceMotion = useReducedMotion();

  return {
    content: doravaShowcaseModel,
    reduceMotion,
  };
}
