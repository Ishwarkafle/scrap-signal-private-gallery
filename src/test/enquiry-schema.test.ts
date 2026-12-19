import { describe, expect, it } from "vitest";
import { enquirySchema, sniffImage } from "@/lib/enquiry-schema";

const valid = {
  service: "scrap-car-removal",
  year: "2012",
  make: "Honda",
  model: "Civic",
  condition: "Does not run",
  drivable: "No",
  ownership: "Have it",
  fullname: "Sam Patel",
  phone: "416 555 0123",
  contact: "Phone",
  postal: "m4c1a1",
  consent: "true",
};

describe("enquiry rules", () => {
  it("accepts a complete enquiry and formats the Ontario postal code", () => {
    const r = enquirySchema.parse(valid);
    expect(r.postal).toBe("M4C 1A1");
  });
  it("rejects postal codes outside Ontario", () => {
    expect(enquirySchema.safeParse({ ...valid, postal: "V6B 1A1" }).success).toBe(false);
  });
  it("rejects vehicles older than 1980", () => {
    expect(enquirySchema.safeParse({ ...valid, year: "1979" }).success).toBe(false);
  });
  it("requires the privacy acknowledgement", () => {
    expect(enquirySchema.safeParse({ ...valid, consent: "false" }).success).toBe(false);
  });
  it("accepts postal-only location and phone contact without email, VIN or photos", () => {
    expect(enquirySchema.safeParse(valid).success).toBe(true);
  });
  it("requires the postal code", () => {
    const { postal, ...withoutPostal } = valid;
    expect(enquirySchema.safeParse(withoutPostal).success).toBe(false);
  });
  it("does not offer email contact", () => {
    expect(enquirySchema.safeParse({ ...valid, contact: "Email" }).success).toBe(false);
  });
  it("accepts WhatsApp contact using the phone number", () => {
    expect(enquirySchema.safeParse({ ...valid, contact: "WhatsApp" }).success).toBe(true);
  });
  it("needs 10 to 15 phone digits", () => {
    expect(enquirySchema.safeParse({ ...valid, phone: "555 0123" }).success).toBe(false);
  });
  it("types photos from contents, not names", () => {
    expect(sniffImage(new Uint8Array([0xff, 0xd8, 0xff, 0xe0]))).toBe("image/jpeg");
    expect(sniffImage(new TextEncoder().encode("<svg></svg>"))).toBeNull();
  });
});
