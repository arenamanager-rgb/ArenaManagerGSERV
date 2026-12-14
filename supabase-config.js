export const SUPABASE_URL = "https://zawmnidaesvspegsjwov.supabase.co";
export const SUPABASE_ANON_KEY = "sb_publishable_ci43FWKN312DiNd0TwZAuQ_N1dXo7Bs";

export const SITE_URL = window.location.origin;
export const RESET_REDIRECT_URL = `${SITE_URL}/reset.html`;
export const DASHBOARD_REDIRECT_URL = `${SITE_URL}/dashboard.html`;
export const LOGIN_REDIRECT_URL = `${SITE_URL}/index.html`;

let supabaseClientInstance = null;

export function getSupabaseClient() {
  if (supabaseClientInstance) {
    return supabaseClientInstance;
  }

  if (!window.supabase || typeof window.supabase.createClient !== "function") {
    throw new Error("SDK Supabase non chargé.");
  }

  supabaseClientInstance = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true
    }
  });

  return supabaseClientInstance;
}
