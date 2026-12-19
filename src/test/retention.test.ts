import { describe, expect, it } from "vitest";
import { retentionCutoff } from "@/lib/retention";

describe("retentionCutoff", () => {
  it("keeps exactly 24 calendar months between ordinary dates", () => {
    expect(retentionCutoff(new Date("2026-12-18T08:00:00Z")).toISOString()).toBe("2024-12-18T08:00:00.000Z");
  });

  it("does not roll leap-day retention into March", () => {
    expect(retentionCutoff(new Date("2028-02-29T08:00:00Z")).toISOString()).toBe("2026-02-28T08:00:00.000Z");
  });
});
