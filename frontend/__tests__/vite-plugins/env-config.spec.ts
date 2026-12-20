import { describe, expect, it } from "vitest";

import { envConfig } from "../../vite-plugins/env-config";

async function loadConfig(
  isDevelopment: boolean,
  env: Record<string, string> = {},
): Promise<unknown> {
  const plugin = envConfig({ isDevelopment, clientVersion: "TESTING", env });
  const load = plugin.load;
  if (typeof load !== "function") throw new Error("Missing config loader");
  return await load.call({} as never, "\0virtual:env-config");
}

describe("independent fork backend", () => {
  it.each([true, false])("uses localhost with development=%s", async (dev) => {
    const source = await loadConfig(dev);
    expect(source).toContain('"backendUrl":"http://localhost:5005"');
    expect(source).not.toContain("api.monkeytype.com");
  });

  it.each([true, false])(
    "accepts a configured own backend with development=%s",
    async (dev) => {
      const source = await loadConfig(dev, {
        BACKEND_URL: "https://typing.example.org",
      });
      expect(source).toContain('"backendUrl":"https://typing.example.org"');
    },
  );

  it.each([true, false])(
    "treats an empty backend URL as localhost with development=%s",
    async (dev) => {
      const source = await loadConfig(dev, { BACKEND_URL: "" });
      expect(source).toContain('"backendUrl":"http://localhost:5005"');
      expect(source).not.toContain("api.monkeytype.com");
    },
  );
});
