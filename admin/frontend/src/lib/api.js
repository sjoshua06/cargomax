import { supabase } from "./supabase";

const API_BASE = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");

/**
 * Authenticated fetch wrapper against the CargoMax admin backend.
 * Automatically attaches the current Supabase Bearer token.
 */
export async function apiFetch(path, options = {}) {
  const { data: sessionData } = await supabase.auth.getSession();
  const token = options.token ?? sessionData.session?.access_token;

  const headers = new Headers(options.headers || {});
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const url = `${API_BASE}${path}`;
  const res = await fetch(url, { ...options, headers });
  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const err = new Error(data.error || data.message || `Request failed (HTTP ${res.status})`);
    err.status = res.status;
    err.details = data.details;
    throw err;
  }

  return data;
}
