import { describe, expect, it } from "vitest";
import { reviewSummary } from "@/lib/customer-reviews";

describe("Customer review summary", () => {
  it("calculates 4.7 out of 5 from the ten supplied reviews", () => {
    expect(reviewSummary.count).toBe(10);
    expect(reviewSummary.average).toBe("4.7");
  });
});
