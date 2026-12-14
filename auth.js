import {
  getSupabaseClient,
  RESET_REDIRECT_URL,
  DASHBOARD_REDIRECT_URL,
  LOGIN_REDIRECT_URL
} from "./supabase-config.js";

export async function getCurrentSession() {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase.auth.getSession();
  if (error) {
    throw error;
  }
  return data.session;
}

export async function getCurrentUser() {
  const session = await getCurrentSession();
  return session ? session.user : null;
}

export async function signUpWithEmail({ email, password, fullName = "" }) {
  const supabase = getSupabaseClient();
  const cleanEmail = String(email || "").trim().toLowerCase();

  const { data, error } = await supabase.auth.signUp({
    email: cleanEmail,
    password,
    options: {
      emailRedirectTo: DASHBOARD_REDIRECT_URL,
      data: {
        full_name: String(fullName || "").trim()
      }
    }
  });

  if (error) {
    throw error;
  }

  return data;
}

export async function signInWithEmail({ email, password }) {
  const supabase = getSupabaseClient();
  const cleanEmail = String(email || "").trim().toLowerCase();

  const { data, error } = await supabase.auth.signInWithPassword({
    email: cleanEmail,
    password
  });

  if (error) {
    throw error;
  }

  return data;
}

export async function signOutUser(redirectTo = LOGIN_REDIRECT_URL) {
  const supabase = getSupabaseClient();
  const { error } = await supabase.auth.signOut();
  if (error) {
    throw error;
  }
  if (redirectTo) {
    window.location.href = redirectTo;
  }
}

export async function requestPasswordReset(email) {
  const supabase = getSupabaseClient();
  const cleanEmail = String(email || "").trim().toLowerCase();

  const { data, error } = await supabase.auth.resetPasswordForEmail(cleanEmail, {
    redirectTo: RESET_REDIRECT_URL
  });

  if (error) {
    throw error;
  }

  return data;
}

export async function updateNewPassword(newPassword) {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase.auth.updateUser({
    password: newPassword
  });

  if (error) {
    throw error;
  }

  return data;
}
