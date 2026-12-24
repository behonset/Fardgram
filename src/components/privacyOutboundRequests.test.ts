import { describe, expect, it } from "vitest";

import translator from "./MessageTranslator.tsx?raw";
import dashboard from "./NetworkMonitorDashboard.tsx?raw";

describe("privacy-sensitive diagnostics", () => {
  it("does not send message text to a translation service", () => {
    expect(translator).not.toContain("translate.googleapis.com");
    expect(translator).not.toMatch(/\bfetch\s*\(/);
  });

  it("does not query an external service for the user's public IP", () => {
    expect(dashboard).not.toContain("api.ipify.org");
    expect(dashboard).not.toMatch(/\bfetch\s*\(/);
  });
});
