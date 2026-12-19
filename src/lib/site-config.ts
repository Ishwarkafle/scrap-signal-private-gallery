// Client-safe business configuration, carried over from the original site.config.json.
export const SITE = {
  name: "Auto Scrap Removal",
  referencePrefix: "ASR",
  phone: "+1 (289) 768-0609",
  retentionMonths: 24,
  services: [
    { slug: "scrap-car-removal", name: "Scrap car removal" },
    { slug: "cash-for-cars", name: "Cash for cars" },
    { slug: "junk-car-removal", name: "Junk car removal" },
    { slug: "accident-damaged-car-removal", name: "Accident-damaged car removal" },
    { slug: "used-car-buying", name: "Used car buying" },
    { slug: "other-services", name: "Other services" },
  ],
} as const;

export const SERVICE_LABELS: Record<string, string> = Object.fromEntries(
  SITE.services.map((s) => [s.slug, s.name]),
);

export const STATUS_LABELS: Record<string, string> = {
  new: "New",
  in_review: "In review",
  contacted: "Contacted",
  offer_sent: "Offer sent",
  scheduled: "Scheduled",
  completed: "Completed",
  declined: "Declined",
  archived: "Archived",
};
