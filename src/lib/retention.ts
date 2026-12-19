import { SITE } from "./site-config";

export const RETENTION_BATCH_SIZE = 200;

/** Calendar-month retention without rolling short months into the following month. */
export function retentionCutoff(now: Date): Date {
  const cutoff = new Date(now);
  const originalDay = cutoff.getUTCDate();
  cutoff.setUTCDate(1);
  cutoff.setUTCMonth(cutoff.getUTCMonth() - SITE.retentionMonths);
  const lastDay = new Date(Date.UTC(cutoff.getUTCFullYear(), cutoff.getUTCMonth() + 1, 0)).getUTCDate();
  cutoff.setUTCDate(Math.min(originalDay, lastDay));
  return cutoff;
}
