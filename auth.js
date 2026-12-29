import {
getSupabaseClient,
RESET_REDIRECT_URL,
DASHBOARD_REDIRECT_URL,
LOGIN_REDIRECT_URL
} from "./supabase-config.js";

const ARENA_SESSION_KEY = "arena_access_session";

function readStorage(key) {
try {
return sessionStorage.getItem(key) || localStorage.getItem(key);
} catch (_) {
return null;
}
}

function writeStorage(key, value) {
try { sessionStorage.setItem(key, value); } catch (_) {}
try { localStorage.setItem(key, value); } catch (_) {}
}

function removeStorage(key) {
try { sessionStorage.removeItem(key); } catch (_) {}
try { localStorage.removeItem(key); } catch (_) {}
}

export function getArenaSession() {
try {
const raw = readStorage(ARENA_SESSION_KEY);
return raw ? JSON.parse(raw) : null;
} catch (_) {
return null;
}
}

export function setArenaSession(sessionData) {
writeStorage(ARENA_SESSION_KEY, JSON.stringify(sessionData));
}

export function clearArenaSession() {
removeStorage(ARENA_SESSION_KEY);
}

export async function signInWithAccessCode({ loginCode, secret }) {
const supabase = getSupabaseClient();
const cleanCode = String(loginCode || "").trim().toUpperCase();
const cleanSecret = String(secret || "");

if (!cleanCode || !cleanSecret) {
throw new Error("Saisissez votre identifiant et votre code d'accès.");
}

const { data, error } = await supabase.rpc("verify_access_code", {
p_login_code: cleanCode,
p_plain_secret: cleanSecret
});

if (error) {
throw error;
}

const account = Array.isArray(data) ? data[0] : data;
if (!account) {
throw new Error("Identifiant ou code d'accès invalide.");
}

const sessionObj = {
account_id: account.account_id,
login_code: account.login_code,
role: account.role || "admin",
player_id: account.player_id || null,
label: account.label || account.login_code
};

setArenaSession(sessionObj);
return sessionObj;
}

export async function getCurrentSession() {
const arenaSession = getArenaSession();
if (arenaSession) {
return { user: null, arena: arenaSession };
}

const supabase = getSupabaseClient();
const { data, error } = await supabase.auth.getSession();
if (error) {
throw error;
}
return data.session;
}

export async function getCurrentUser() {
const session = await getCurrentSession();
if (!session) return null;
if (session.arena) {
return {
email: session.arena.login_code,
role: session.arena.role,
label: session.arena.label,
player_id: session.arena.player_id
};
}
return session.user || null;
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
clearArenaSession();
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
clearArenaSession();
const supabase = getSupabaseClient();
try {
await supabase.auth.signOut();
} catch (_) {}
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
