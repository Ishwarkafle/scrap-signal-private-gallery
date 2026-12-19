import { createFileRoute } from "@tanstack/react-router";
import { enquirySchema, fieldErrors } from "@/lib/enquiry-schema";
import { notifyOwner } from "@lovable.dev/email-js";
import { SERVICE_LABELS, SITE } from "@/lib/site-config";

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });

async function sha256Hex(data: ArrayBuffer | Uint8Array | string) {
  const buf = typeof data === "string" ? new TextEncoder().encode(data) : data;
  const d = await crypto.subtle.digest("SHA-256", buf as BufferSource);
  return [...new Uint8Array(d)].map((x) => x.toString(16).padStart(2, "0")).join("");
}

// Guest enquiries are validated on the server and stored before owner notification.
export const Route = createFileRoute("/api/public/enquiries")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let form: FormData;
        try {
          form = await request.formData();
        } catch {
          return json(400, { error: "bad_request", message: "Please check your details and try again." });
        }
        const fields: Record<string, string> = {};
        for (const [k, v] of form.entries()) {
          if (typeof v !== "string" && v.size > 0) return json(422, { error: "validation_failed", message: "This form does not accept photo uploads." });
          if (typeof v === "string") fields[k] = v;
        }
        const parsed = enquirySchema.safeParse(fields);
        if (!parsed.success) return json(422, { error: "validation_failed", fields: fieldErrors(parsed.error) });
        const data = parsed.data;

        if (data.website) {
          return json(201, { reference: `${SITE.referencePrefix}-${1000 + Math.floor(Math.random() * 9000)}`, status: "received" });
        }

        const { supabaseAdmin } = await import("@/lib/supabase.server");
        const ip = request.headers.get("cf-connecting-ip") || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "";
        const ipHash = ip ? (await sha256Hex(`ip:${ip}`)).slice(0, 32) : null;

        const { data: row, error } = await supabaseAdmin
          .from("enquiries")
          .insert({
            service: data.service,
            vehicle_year: data.year,
            make: data.make,
            model: data.model,
            condition: data.condition,
            drivable: data.drivable === "Yes",
            ownership: data.ownership,
            mileage_km: data.mileage ?? null,
            vin: null,
            vehicle_notes: data.notes ?? null,
            full_name: data.fullname,
            email: null,
            phone: data.phone,
            contact_method: data.contact,
            city: "",
            postal_code: data.postal,
            street: null,
            access_notes: null,
            consent: true,
            ip_hash: ipHash,
            user_agent: (request.headers.get("user-agent") || "").slice(0, 300),
          })
          .select("id, reference")
          .single();
        if (error || !row) {
          console.error("enquiry_insert_failed", error?.code);
          return json(500, { error: "server_error", message: "We couldn’t send your enquiry just now. Please try again in a moment." });
        }

        const notification = await notifyOwner(
          { subject: "New Auto Scrap Removal enquiry", text: `Reference: ${row.reference}\nService: ${SERVICE_LABELS[data.service]}\nLocation: ${data.postal}, Ontario\nVehicle: ${data.year} ${data.make} ${data.model}\nCondition: ${data.condition}\nName: ${data.fullname}\nPhone: ${data.phone}\nPreferred contact: ${data.contact}\n\nOpen the enquiry dashboard to follow up.` },
          { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `enquiry-${row.id}` },
        );
        console.log("owner notification", JSON.stringify(notification));

        return json(201, {
          reference: row.reference,
          status: "received",
          summary: {
            service: SERVICE_LABELS[data.service],
            vehicle: [data.year, data.make, data.model].join(" "),
            postal: data.postal,
            firstName: data.fullname.split(/\s+/)[0],
          },
        });
      },
    },
  },
});
