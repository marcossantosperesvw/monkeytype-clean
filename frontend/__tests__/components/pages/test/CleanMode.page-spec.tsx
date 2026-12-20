import { afterEach, describe, expect, it } from "vitest";

import {
  requestCleanResult,
  setCleanModeEnabled,
} from "../../../../src/ts/states/clean-mode";
import {
  cleanupTestPage,
  renderTestPage,
} from "../../../__harness__/test-page";

afterEach(async () => cleanupTestPage());

describe("clean test page", () => {
  it("keeps finished words without results or a spinner", async () => {
    const page = await renderTestPage({
      words: ["the", "fox"],
      cleanMode: true,
    });
    await page.type("the fox");
    await page.advance(1000);

    expect(page.phase()).toBe("finished");
    expect(page.resultScreen()).toEqual({ result: false, spinner: false });
    expect(page.word(0).letters().map((letter) => letter.char)).toEqual([
      "t",
      "h",
      "e",
    ]);
    expect(page.isTestFadedOut()).toBe(false);
  });

  it("reveals the original result only when requested", async () => {
    const page = await renderTestPage({
      words: ["the", "fox"],
      cleanMode: true,
    });
    await page.type("the fox");
    await page.advance(500);
    requestCleanResult();
    await page.advance(500);

    expect(page.resultScreen()).toEqual({ result: true, spinner: false });
  });

  it("waits for a pending result after a request", async () => {
    const page = await renderTestPage({
      words: ["the", "fox"],
      cleanMode: true,
    });
    page.holdResult();
    await page.type("the fox");
    requestCleanResult();
    await page.advance(500);
    expect(page.resultScreen().result).toBe(false);

    page.releaseResult();
    await page.advance(500);
    expect(page.resultScreen().result).toBe(true);
  });

  it("restores the result when leaving clean mode", async () => {
    const page = await renderTestPage({
      words: ["the", "fox"],
      cleanMode: true,
    });
    await page.type("the fox");
    await page.advance(500);
    setCleanModeEnabled(false);
    await page.advance(500);

    expect(page.resultScreen().result).toBe(true);
  });

  it("does not reveal an old result during a restart", async () => {
    const page = await renderTestPage({
      words: ["the", "fox"],
      cleanMode: true,
    });
    await page.type("the fox");
    await page.advance(500);
    page.restart();
    requestCleanResult();
    await page.advance(1000);

    expect(page.phase()).toBe("ready");
    expect(page.resultScreen()).toEqual({ result: false, spinner: false });
  });

  it("switches mode without typing the shortcut into the test", async () => {
    const page = await renderTestPage({
      words: ["the", "fox"],
      cleanMode: true,
    });
    document.dispatchEvent(
      new KeyboardEvent("keydown", {
        key: "1",
        code: "Digit1",
        altKey: true,
        bubbles: true,
        cancelable: true,
      }),
    );
    await page.advance(1000);

    expect(page.phase()).toBe("ready");
    expect(page.testSettings().mode).toBe("time");
  });
});
