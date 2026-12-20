import { describe, expect, it } from "vitest";

import { getCleanShortcut } from "../../src/ts/input/clean-shortcuts";

type ShortcutEvent = Parameters<typeof getCleanShortcut>[0];

function event(overrides: Partial<ShortcutEvent> = {}): ShortcutEvent {
  return {
    code: "Digit1",
    altKey: true,
    ctrlKey: false,
    metaKey: false,
    shiftKey: false,
    repeat: false,
    isComposing: false,
    getModifierState: () => false,
    ...overrides,
  };
}

describe("clean mode shortcuts", () => {
  it.each([
    ["Digit1", "time"],
    ["Digit2", "words"],
    ["Digit3", "quote"],
    ["Digit4", "zen"],
    ["Digit5", "custom"],
  ])("Alt+%s selects the original %s mode", (code, mode) => {
    expect(getCleanShortcut(event({ code }))).toEqual({ action: "mode", mode });
  });

  it.each([
    ["KeyC", "toggle"],
    ["KeyR", "result"],
    ["Digit0", "duration"],
    ["KeyL", "language"],
  ])("Alt+%s requests %s", (code, action) => {
    expect(getCleanShortcut(event({ code }))).toEqual({ action });
  });

  it.each([
    { altKey: false },
    { ctrlKey: true },
    { metaKey: true },
    { shiftKey: true },
    { repeat: true },
    { isComposing: true },
    { getModifierState: () => true },
    { code: "KeyX" },
    { code: "Escape" },
    { code: "Tab" },
    { code: "" },
    { code: "toString" },
    { code: "KeyD" },
  ])("leaves typing, IME and other shortcuts alone: %o", (overrides) => {
    expect(getCleanShortcut(event(overrides))).toBeUndefined();
  });
});
