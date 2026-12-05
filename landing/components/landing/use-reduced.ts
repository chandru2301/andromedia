"use client";

import { useSyncExternalStore } from "react";
import { useReducedMotion } from "motion/react";

/**
 * True only after hydration and only when the user prefers reduced motion.
 * The server snapshot is always false, so the first client render matches the
 * server markup; the real preference is applied right after.
 */
export function useReduced(): boolean {
  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  return useReducedMotion() === true && hydrated;
}
