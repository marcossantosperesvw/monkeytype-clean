import { createEffect, JSXElement, on, onCleanup, onMount } from "solid-js";

import { setConfig } from "../../../config/setters";
import { getConfig } from "../../../config/store";
import { getCleanShortcut } from "../../../input/clean-shortcuts";
import {
  requestCleanResult,
  setCleanResultRequested,
  toggleCleanMode,
} from "../../../states/clean-mode";
import { showCommandline } from "../../../states/commandline";
import { showModal } from "../../../states/modals";
import { getCompositionData } from "../../../states/test";
import { getTestId, isTestFinished } from "../../../test/engine/state";
import { isAnyPopupVisible } from "../../../utils/misc";
import { focusWordsEvent } from "./focus-words";

/** Test-scoped shortcuts; native Escape and restart bindings stay in charge. */
export function CleanMode(): JSXElement {
  createEffect(on(getTestId, () => setCleanResultRequested(false)));

  onMount(() => {
    const onKeyDown = (event: KeyboardEvent): void => {
      const shortcut = getCleanShortcut(event);
      if (shortcut === undefined) return;
      if (isAnyPopupVisible() || getCompositionData() !== "") return;

      const target = document.activeElement;
      // Leave forms, links and contenteditable controls their own shortcuts.
      if (
        target instanceof HTMLElement &&
        target.id !== "wordsInput" &&
        target.closest("input, textarea, select, button, a, [contenteditable]")
      ) {
        return;
      }
      if (shortcut.action === "result" && !isTestFinished()) return;

      event.preventDefault();
      event.stopImmediatePropagation();

      switch (shortcut.action) {
        case "toggle":
          toggleCleanMode();
          focusWordsEvent.dispatch({ force: false });
          break;
        case "result":
          requestCleanResult();
          break;
        case "mode":
          // setConfig runs the original validation and restart lifecycle.
          if (setConfig("mode", shortcut.mode) && shortcut.mode === "custom") {
            showModal("CustomText");
          }
          break;
        case "duration":
          if (getConfig.mode === "time") {
            showCommandline({ subgroupOverride: "time" });
          } else if (getConfig.mode === "words") {
            showCommandline({ subgroupOverride: "words" });
          } else if (getConfig.mode === "quote") {
            showCommandline({ subgroupOverride: "quoteLength" });
          } else if (getConfig.mode === "custom") {
            showModal("CustomText");
          } else {
            showCommandline();
          }
          break;
        case "language":
          showCommandline({ subgroupOverride: "language" });
          break;
      }
    };

    // Capture before WordsInput can treat a shortcut as a typing key.
    document.addEventListener("keydown", onKeyDown, true);
    onCleanup(() => document.removeEventListener("keydown", onKeyDown, true));
  });

  return null;
}
