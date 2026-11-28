import { describe, expect, it } from "vitest";

import { siteConfig } from "@/config/site";

describe("Snotch paywall pricing", () => {
  it("sets the user's requested one-time price at $10 USD", () => {
    expect(siteConfig.paywall.priceUsd).toBe(10);
    expect(siteConfig.paywall.billingModel).toBe("one_time");
  });
});