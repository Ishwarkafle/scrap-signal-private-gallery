import { createFileRoute } from "@tanstack/react-router";
import { authenticateCronRequest } from "@/lib/cron-auth.server";
import { RETENTION_BATCH_SIZE, retentionCutoff } from "@/lib/retention";

export const Route = createFileRoute("/api/public/hooks/retention-cleanup")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const authFailure = await authenticateCronRequest(request);
        if (authFailure) return authFailure;

        const cutoff = retentionCutoff(new Date()).toISOString();
        const { supabaseAdmin } = await import("@/lib/supabase.server");
        const { data: expired, error: readError } = await supabaseAdmin
          .from("enquiries")
          .select("id, enquiry_photos(storage_path)")
          .lt("created_at", cutoff)
          .order("id", { ascending: true })
          .limit(RETENTION_BATCH_SIZE);

        if (readError) {
          console.error("retention_read_failed", readError.code);
          return Response.json({ success: false, error: "cleanup_failed" }, { status: 500 });
        }

        const rows = expired ?? [];
        if (rows.length === 0) {
          return Response.json(
            { success: true, deleted: 0, photosRemoved: 0, cutoff },
            { headers: { "cache-control": "no-store" } },
          );
        }

        const enquiryIds = rows.map((row) => row.id);
        const paths = rows.flatMap((row) => row.enquiry_photos.map((photo) => photo.storage_path));

        if (paths.length > 0) {
          const { error: storageError } = await supabaseAdmin.storage.from("enquiry-photos").remove(paths);
          if (storageError) {
            console.error("retention_storage_failed", storageError.name);
            return Response.json({ success: false, error: "cleanup_failed" }, { status: 500 });
          }
        }

        const { data: deleted, error: deleteError } = await supabaseAdmin
          .from("enquiries")
          .delete()
          .in("id", enquiryIds)
          .select("id");

        if (deleteError) {
          console.error("retention_delete_failed", deleteError.code);
          return Response.json({ success: false, error: "cleanup_failed" }, { status: 500 });
        }

        return Response.json(
          { success: true, deleted: deleted?.length ?? 0, photosRemoved: paths.length, cutoff },
          { headers: { "cache-control": "no-store" } },
        );
      },
    },
  },
});
