import type { Config } from "@monkeytype/schemas/configs";

type CleanShortcut =
  | { action: "mode"; mode: Config["mode"] }
  | { action: "toggle" | "result" | "duration" | "language" };

type ShortcutEvent = Pick<
  KeyboardEvent,
  | "code"
  | "altKey"
  | "ctrlKey"
  | "metaKey"
  | "shiftKey"
  | "repeat"
  | "isComposing"
  | "getModifierState"
>;

const shortcuts: Readonly<Record<string, CleanShortcut | undefined>> = {
  Digit1: { action: "mode", mode: "time" },
  Digit2: { action: "mode", mode: "words" },
  Digit3: { action: "mode", mode: "quote" },
  Digit4: { action: "mode", mode: "zen" },
  Digit5: { action: "mode", mode: "custom" },
  KeyC: { action: "toggle" },
  KeyR: { action: "result" },
  Digit0: { action: "duration" },
  KeyL: { action: "language" },
};

/** Physical keys work with Option on macOS too, which changes event.key. */
export function getCleanShortcut(
  event: ShortcutEvent,
): CleanShortcut | undefined {
  if (
    !event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey ||
    event.repeat ||
    event.isComposing ||
    event.getModifierState("AltGraph")
  ) {
    return undefined;
  }
  return Object.hasOwn(shortcuts, event.code)
    ? shortcuts[event.code]
    : undefined;
}
