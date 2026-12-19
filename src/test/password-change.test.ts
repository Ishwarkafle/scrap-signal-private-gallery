import { describe, expect, it } from "vitest";
import { passwordChangeError } from "@/lib/password-change";

describe("passwordChangeError", () => {
  it("requires the current password", () => {
    expect(passwordChangeError("", "new-password", "new-password")).toBe("Enter your current password.");
  });

  it("requires at least eight characters", () => {
    expect(passwordChangeError("current-password", "short", "short")).toBe("Your new password must be at least 8 characters.");
  });

  it("requires a different new password", () => {
    expect(passwordChangeError("same-password", "same-password", "same-password")).toBe("Choose a different new password.");
  });

  it("requires matching confirmation", () => {
    expect(passwordChangeError("current-password", "new-password", "different-password")).toBe("The new passwords do not match.");
  });

  it("accepts a valid password change", () => {
    expect(passwordChangeError("current-password", "new-password", "new-password")).toBe("");
  });
});
