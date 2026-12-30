// Member accounts stored in your Supabase database.
// The phone number is the login name; Supabase keeps the password securely hashed.
import { supabase } from "@/integrations/supabase/client";

export type DemoUser = {
  id: string;
  uid: string;
  email: string;
  /** Older accounts stored their phone number here; new accounts store their email. */
  phone: string;
  nickname: string;
  inviteCode: string;
  joinedAt: string;
};

let currentUser: DemoUser | null = null;

export function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

export function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(normalizeEmail(email));
}

function friendlyError(message: string) {
  const m = message.toLowerCase();
  if (m.includes("already registered") || m.includes("already been registered")) return "This email is already registered. Please log in.";
  if (m.includes("invalid login credentials")) return "Wrong email or password.";
  if (m.includes("email not confirmed")) return "Please confirm your email first. Open the link we sent to your inbox, then log in.";
  if (m.includes("rate limit")) return "Too many attempts. Please wait a few minutes and try again.";
  if (m.includes("invalid") && m.includes("email")) return "Please enter a valid email address.";
  return message;
}

async function fetchProfile(userId: string, email: string): Promise<DemoUser | null> {
  const { data, error } = await supabase
    .from("profiles")
    .select("id, uid, phone, nickname, invite_code, created_at")
    .eq("id", userId)
    .maybeSingle();
  if (error || !data) return null;
  return {
    id: data.id,
    uid: String(data.uid),
    email,
    phone: data.phone,
    nickname: data.nickname,
    inviteCode: data.invite_code,
    joinedAt: data.created_at,
  };
}

export type RegisterResult = { user: DemoUser; needsConfirmation: false } | { user: null; needsConfirmation: true };

export async function register(email: string, password: string, inviteCode = ""): Promise<RegisterResult> {
  const clean = normalizeEmail(email);
  const code = inviteCode.trim().toUpperCase();
  if (code) {
    const { data: ok } = await supabase.rpc("invite_code_exists", { _code: code });
    if (!ok) throw new Error("That invite code doesn't exist.");
  }
  const { data, error } = await supabase.auth.signUp({
    email: clean,
    password,
    options: {
      // "phone" is kept filled with the email so the existing profiles table (phone is required) keeps working.
      data: { email: clean, phone: clean, invite_code: code },
      ...(typeof window !== "undefined" ? { emailRedirectTo: `${window.location.origin}/?mode=login` } : {}),
    },
  });
  if (error) throw new Error(friendlyError(error.message));
  // Supabase returns a user with no identities when the email is already registered.
  if (data.user && data.user.identities && data.user.identities.length === 0) {
    throw new Error(friendlyError("already registered"));
  }
  if (!data.session || !data.user) return { user: null, needsConfirmation: true };
  const user = await fetchProfile(data.user.id, clean);
  if (!user) throw new Error("Account created but the profile is missing. Did you run the database SQL?");
  currentUser = user;
  return { user, needsConfirmation: false };
}

export async function login(email: string, password: string): Promise<DemoUser> {
  const clean = normalizeEmail(email);
  const { data, error } = await supabase.auth.signInWithPassword({ email: clean, password });
  if (error) throw new Error(friendlyError(error.message));
  const user = await fetchProfile(data.user.id, data.user.email ?? clean);
  if (!user) throw new Error("No profile found for this account.");
  await supabase.rpc("touch_last_login");
  currentUser = user;
  return user;
}

export async function sendPasswordReset(email: string) {
  const { error } = await supabase.auth.resetPasswordForEmail(normalizeEmail(email), typeof window !== "undefined" ? { redirectTo: `${window.location.origin}/?mode=login` } : {});
  if (error) throw new Error(friendlyError(error.message));
}

/** Loads the signed-in member (or null). Call once when the app opens. */
export async function loadCurrentUser(): Promise<DemoUser | null> {
  const { data } = await supabase.auth.getSession();
  const session = data.session;
  currentUser = session ? await fetchProfile(session.user.id, session.user.email ?? "") : null;
  return currentUser;
}

/** The member loaded by loadCurrentUser / login / register. */
export function getCurrentUser(): DemoUser | null {
  return currentUser;
}

export async function logout() {
  currentUser = null;
  await supabase.auth.signOut();
}

/** mahmood@gmail.com -> mah****@gmail.com */
export function maskEmail(email: string) {
  const [name = "", domain] = email.split("@");
  if (!domain) return email;
  return `${name.slice(0, Math.min(3, name.length))}****@${domain}`;
}

/** Kept for older screens; shows the masked email when there is one. */
export function maskPhone(value: string) {
  if (value.includes("@")) return maskEmail(value);
  return value.length > 6 ? `${value.slice(0, 4)}****${value.slice(-3)}` : value;
}
