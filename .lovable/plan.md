# Safe migration to CarScrap_final

## Goal
Move the archive's backend to your own existing Supabase project, CarScrap_final. Preserve the website exactly. Do not enable new Lovable Cloud, overwrite destination data or remove the old backend. This is the approval checkpoint: no app code or live backend has changed.

## Confirmed inspection findings
- Stack: React 19, TypeScript, TanStack Start/Router, Tailwind 4, Supabase JS and Vitest. Needs server-capable hosting.
- Routes: home, services/details, scrap-car removal, how it works, service areas, quote, thank-you, contact, privacy, terms, admin, sitemap, health check and legacy redirects/fallback.
- The SQL defines eight tables: `user_roles`, `staff_invites`, `staff_profiles`, `enquiries`, `enquiry_photos`, `enquiry_notes`, `audit_log`, `mail_jobs`; the `app_role` enum; indexes, constraints, foreign keys, RLS and grants.
- Five SQL functions: `has_role`, `is_staff`, `grant_staff_on_verified`, `set_enquiry_reference`, `touch_updated_at`. Three triggers handle verified staff grants, enquiry references and updated timestamps.
- Admin uses Supabase Auth, staff roles, enquiry filters/CSV export, notes, status updates, audits and private-photo viewing/deletion.
- `POST /api/public/enquiries` validates guests, writes with a server-only privileged client and calls Lovable owner notification. New photo uploads are explicitly rejected; historical photos remain supported.
- `POST /api/public/hooks/retention-cleanup` verifies a bearer secret, then deletes enquiries older than 24 calendar months and their photos, in batches of 200.
- Storage policies/call sites reference `enquiry-photos` and staff signed URLs. Actual bucket settings and stored bytes are not supplied.
- Images use Unsplash URLs. Historical pointer-asset notes do not match active source; verify images/fonts before running asset scripts.
- No application/user record export was supplied. A private `.env` was excluded from inspection/import. No AI, payments or separate edge-function source was found in inspected source.

The migration SQL does not prove either live database matches it. Source rows, effective security settings, additional objects, bucket configuration, schedules and destination contents remain unverified.

## Lovable dependencies and replacements
| Dependency | Treatment |
| --- | --- |
| Managed Supabase client/server environment | Point all clients at verified CarScrap_final values, retaining user-token validation and RLS. |
| Server privileged key | Obtain destination credential securely; server-only, never `VITE_`. |
| `@lovable.dev/email-js`, `notifyOwner`, `LOVABLE_API_KEY` | Replace with independent email/SMTP delivery after confirming provider, sender and recipient. Verify receipt before removing old sending. Auth emails are separate. |
| `LOVABLE_CRON_SECRET`, previous secret | Replace with app-owned retention secrets; preserve authenticated endpoint and constant-time verification, reconfigure scheduler after import. |
| `LOVABLE_DB_MIGRATION_URL` | Use server/local-only `DATABASE_URL` if Drizzle tooling is chosen, or reviewed SQL; preserve migration history. |
| Preview session-storage broker | Keep if needed in Lovable preview; verify normal browser storage locally/deployed before removing coupling. |
| Lovable error-reporting hooks | Keep optional preview hooks; preserve ordinary error logging outside Lovable. |
| `@lovable.dev/vite-tanstack-config` | Keep supported preview configuration. Prepare independent Vite/TanStack/Nitro configuration if needed; preserve SSR, styles and security, verify before removal. |
| Old project metadata/config binding | Replace only with verified destination deployment identifiers; do not import the old Lovable project binding. |
| Historical asset script | Not an active runtime dependency in inspected source; verify actual live assets. |

Preserve CARTO, Leaflet, Unsplash, phone and WhatsApp. Check live integrations absent from the archive.

## Implementation order

### 1. Access, backups and baseline
Create the capability ledger before importing app files. Securely inspect source and CarScrap_final: live schema, policies, grants, Auth, buckets, schedules and integrations. Never assume the destination is empty.

Obtain CSV/JSON application and user exports, a full backup and storage bytes with object paths. Lovable exports are under More → Database → Manage → Settings → Export project data, or individual table CSV exports. Download files separately from More → Storage. The full backup is not SQL for the SQL editor. Capture visual baselines; exclude secrets, caches and repository metadata.

### 2. Equivalent schema
Resolve destination conflicts before reviewed SQL is applied in dependency order. Preserve archived and additional verified live tables, columns, relationships, constraints, indexes, enums, functions, triggers and IDs. Verify actual RLS/grants: guests cannot read private data, staff access retains admin/viewer boundaries. Do not rewrite historical migrations or drop existing objects blindly.

### 3. Records and staff identities
Filter CSV/JSON credential fields before reading/importing. Preserve IDs, references, timestamps and relationships; report conflicts. Import in dependency order, prevent reference triggers rewriting imported references, reset identity sequences and reconcile counts/values/relations.

Preserve profiles, roles and note/audit attribution with server-controlled old-to-new user mappings if needed. Resolve duplicate/missing emails before linking. Use verified-email ownership and new-password setup for portable user import; do not assume passwords or sessions transfer. Alternative account restoration requires compatibility verification. Never grant roles from unverified email or client metadata; do not send bulk verification emails.

### 4. Private storage
Inspect privacy, MIME restrictions and size limits. Recreate buckets with the Storage API, not bucket-creation SQL. Copy bytes under original paths; verify counts/checksums and associations. Preserve staff signed URLs, admin deletion, anonymous denial and the form's no-new-photo-upload behavior.

### 5. Full website and notifications
Import reviewed source without design changes, preserving the supported target's pinned TanStack versions, assets and security middleware. Reconnect clients and configure Auth email delivery and local/deployed `/admin` redirects. Preserve endpoint paths, validation, honeypot, references and confirmation summaries.

Confirm independent email provider, sender and owner recipient. Add duplicate-send protection and observable failure/retry handling; notification failure must not lose a stored enquiry. Verify receipt before removing old sending. Preserve historical `mail_jobs` rows and inspect live runtime before assuming a worker exists. Keep retention disabled during import; reconnect its authenticated scheduler after reconciliation.

### 6. Local and deployed verification
- Run existing tests, typecheck and production checks; add tests for changed authorization, identity mapping, reference preservation and notification failures.
- Exercise valid/invalid enquiries, destination writes, confirmation and actual owner-email receipt.
- Verify migrated staff email confirmation, password setup/reset/change, sign-in/out, session refresh and original-record access. Test admin, viewer, unrelated-user and anonymous restrictions.
- Exercise filters, CSV export, notes, status updates, audits, private photos and deletion with disposable records, then clean up.
- Test retention authorization/calendar cutoff with isolated fixtures, not destructive calls on imported data.
- Compare all pages, mobile/desktop layouts, animations, images/fonts, maps, links, sitemap and legacy redirects with the source baseline.
- Verify VS Code local startup and a separate server-capable deployment; static-only hosting cannot preserve the existing server endpoints.

### 7. Cutover and rollback
Keep the old backend intact. Briefly pause source writes, reconcile a final export/delta, switch the tested deployment, rebuild with new public configuration and update Auth/scheduler targets. Monitor sign-ins, writes, email and private files. Keep backups and rollback configuration until verification passes and you explicitly accept decommissioning.

## Environment configuration
Deliver a safe `.env.example`, explicit local install/start/test instructions, and deployment steps. Actual values must come from CarScrap_final/services, never invented credentials or a secret-bearing committed file.

| Variable | Value/exposure |
| --- | --- |
| `VITE_SUPABASE_URL` | Destination API URL; browser-safe, build-time. |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Destination publishable key or supported legacy anon key; browser-safe, build-time. |
| `SUPABASE_URL` | Same destination URL for server requests. |
| `SUPABASE_PUBLISHABLE_KEY` | Same public key for server user-token validation. |
| `SUPABASE_SERVICE_ROLE_KEY` | Destination privileged credential, only local uncommitted environment/deployment secret store. |
| `DATABASE_URL` | Private destination connection string only if migration tooling needs it. |
| `RETENTION_CRON_SECRET` | Shared bearer secret matching authorized scheduler. |
| `RETENTION_CRON_SECRET_PREVIOUS` | Optional previous value during rotation. |
| `VITE_CARTO_API_KEY` | Existing browser-authorized map key. |
| Email configuration | Provider credential, verified sender and owner recipient; exact names depend on confirmed provider, server-only. |

Project-ID variables in the archived example are not used by inspected runtime code. Document actual tooling needs; rebuild after frontend environment changes.

## Approval and remaining inputs
Approval starts source preparation. Live migration waits for secure access, record/user exports, file bytes and confirmed email setup. Completion requires every capability verified or its limitation explicitly accepted.
