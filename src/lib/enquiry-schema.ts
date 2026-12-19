import { z } from "zod";
import { SITE } from "./site-config";

// Server-side validation for the location-first, phone-only enquiry.
const SERVICES = SITE.services.map((s) => s.slug) as unknown as [string, ...string[]];
export const CONDITIONS = ["Runs and drives", "Does not run", "Accident-damaged", "Scrap or junk", "Missing parts"] as const;
export const CONTACT_METHODS = ["Phone", "WhatsApp"] as const;
export const OWNERSHIP = ["Have it", "Don't have it", "Not sure"] as const;

const BAD_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200B-\u200F\u202A-\u202E\u2066-\u2069]/;

const text = (label: string, max: number, min = 1) =>
  z
    .string({ error: `${label} is required.` })
    .trim()
    .min(min, `${label} is required.`)
    .max(max, `${label} must be ${max} characters or fewer.`)
    .refine((v) => !BAD_CHARS.test(v), `${label} contains unsupported characters.`);

const optionalText = (label: string, max: number) =>
  z.preprocess((v) => (typeof v === "string" && v.trim() === "" ? undefined : v), text(label, max).optional());

export const enquirySchema = z.strictObject({
  service: z.enum(SERVICES, { error: "Choose a service." }),
  year: z.coerce
    .number({ error: "Choose the vehicle’s year." })
    .int()
    .min(1980, "Enter a year from 1980 onward.")
    .refine((y) => y <= new Date().getFullYear() + 1, "Enter a valid year."),
  make: text("Make", 40),
  model: text("Model", 60),
  condition: z.enum(CONDITIONS, { error: "Choose the vehicle’s condition." }),
  drivable: z.enum(["Yes", "No"], { error: "Tell us whether it is drivable." }),
  ownership: z.enum(OWNERSHIP, { error: "Tell us about the vehicle permit." }),
  mileage: z.preprocess(
    (v) => (typeof v === "string" ? v.replace(/[,\s]/g, "") : v),
    z.preprocess(
      (v) => (v === "" ? undefined : v),
      z.coerce.number({ error: "Mileage must be a number." }).int().min(0).max(2_000_000, "Mileage looks too high.").optional(),
    ),
  ),
  notes: optionalText("Notes", 1000),
  fullname: text("Full name", 100, 2),
  phone: z
    .string({ error: "Phone number is required." })
    .trim()
    .regex(/^[+()\-.\s\d]{7,25}$/, "Enter a valid phone number.")
    .refine((v) => {
      const d = v.replace(/\D/g, "");
      return d.length >= 10 && d.length <= 15;
    }, "Enter a valid phone number."),
  contact: z.enum(CONTACT_METHODS, { error: "Choose how you’d like us to contact you." }),
  postal: z
    .string({ error: "Postal code is required." })
    .trim()
    .toUpperCase()
    .regex(/^[KLMNP]\d[A-Z][ -]?\d[A-Z]\d$/, "Enter an Ontario postal code, for example M4C 1A1.")
    .transform((v) => v.replace(/[ -]/g, "").replace(/^(.{3})(.{3})$/, "$1 $2")),
  consent: z.literal("true", { error: "Please acknowledge the privacy notice to send your enquiry." }),
  website: z.string().max(200).optional(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path[0] === undefined ? "_form" : String(issue.path[0]);
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}

export const MAX_PHOTOS = 5;
export const MAX_PHOTO_BYTES = 5 * 1024 * 1024;

/** Detects the real image type from file contents (never trusts the browser's label). */
export function sniffImage(bytes: Uint8Array): "image/jpeg" | "image/png" | "image/webp" | null {
  const b = (i: number) => bytes[i] ?? -1;
  if (b(0) === 0xff && b(1) === 0xd8 && b(2) === 0xff) return "image/jpeg";
  if (b(0) === 0x89 && b(1) === 0x50 && b(2) === 0x4e && b(3) === 0x47) return "image/png";
  if (b(0) === 0x52 && b(1) === 0x49 && b(2) === 0x46 && b(3) === 0x46 && b(8) === 0x57 && b(9) === 0x45 && b(10) === 0x42 && b(11) === 0x50)
    return "image/webp";
  return null;
}
