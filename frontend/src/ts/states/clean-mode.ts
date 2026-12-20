import { z } from "zod";

import { createLocalStorageSignal } from "../hooks/createLocalStorageSignal";
import { getVisiblePage } from "./router";

// A fork-only preference: keep it separate from the upstream account config.
export const [isCleanModeEnabled, setCleanModeEnabled] =
  createLocalStorageSignal({
    key: "monkeytype-clean.enabled",
    schema: z.boolean(),
    fallback: true,
  });

export function isCleanTest(): boolean {
  return isCleanModeEnabled() && getVisiblePage() === "test";
}

export function toggleCleanMode(): void {
  setCleanModeEnabled((enabled) => !enabled);
}
