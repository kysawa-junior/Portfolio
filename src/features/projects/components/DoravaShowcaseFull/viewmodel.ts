"use client";

import { useReducedMotion } from "motion/react";
import { doravaShowcaseFullModel } from "./model";

export function useDoravaShowcaseFullViewModel() {
  const reduceMotion = useReducedMotion();

  return {
    content: doravaShowcaseFullModel,
    reduceMotion,
  };
}
