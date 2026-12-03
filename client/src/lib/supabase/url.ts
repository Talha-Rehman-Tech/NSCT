/**
 * Normalizes a Supabase URL so accidental `/rest/v1`, `/auth/v1`, or trailing slashes
 * in environment variables never trigger PostgREST `PGRST125` ("Invalid path specified in request URL").
 */
export function normalizeSupabaseUrl(
  raw?: string,
  fallback = "http://localhost:54321"
): string {
  const trimmed = (raw || "").trim();
  if (!trimmed) return fallback;
  try {
    return new URL(trimmed).origin;
  } catch {
    return (
      trimmed.replace(/\/+$/, "").replace(/\/(rest|auth)\/v1$/i, "") ||
      fallback
    );
  }
}
