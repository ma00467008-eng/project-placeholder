// Member accounts stored in your Supabase database.
// The phone number is the login name; Supabase keeps the password securely hashed.
import { supabase } from "@/integrations/supabase/client";

export type DemoUser = {
  id: string;
  uid: string;
  phone: string;
  nickname: string;
  inviteCode: string;
  joinedAt: string;
};

const EMAIL_DOMAIN = "member.local";
let currentUser: DemoUser | null = null;

/** 3001234567 / 03001234567 / +92 300 1234567 -> 03001234567 */
export function normalizePhone(phone: string) {
  let d = phone.replace(/\D/g, "");
  if (d.startsWith("92") && d.length === 12) d = d.slice(2);
  if (d.length === 10 && d.startsWith("3")) d = `0${d}`;
  return d;
}

const phoneToEmail = (phone: string) => `${normalizePhone(phone)}@${EMAIL_DOMAIN}`;

function friendlyError(message: string) {
  const m = message.toLowerCase();
  if (m.includes("already registered") || m.includes("already been registered")) return "This number is already registered. Please log in.";
  if (m.includes("invalid login credentials")) return "Wrong mobile number or password.";
  if (m.includes("email not confirmed")) return "Sign-up needs “Confirm email” turned off in Supabase (see setup steps).";
  return message;
}

async function fetchProfile(userId: string): Promise<DemoUser | null> {
  const { data, error } = await supabase
    .from("profiles")
    .select("id, uid, phone, nickname, invite_code, created_at")
    .eq("id", userId)
    .maybeSingle();
  if (error || !data) return null;
  return {
    id: data.id,
    uid: String(data.uid),
    phone: data.phone,
    nickname: data.nickname,
    inviteCode: data.invite_code,
    joinedAt: data.created_at,
  };
}

export async function register(phone: string, password: string, inviteCode = ""): Promise<DemoUser> {
  const clean = normalizePhone(phone);
  const code = inviteCode.trim().toUpperCase();
  if (code) {
    const { data: ok } = await supabase.rpc("invite_code_exists", { _code: code });
    if (!ok) throw new Error("That invite code doesn't exist.");
  }
  const { data, error } = await supabase.auth.signUp({
    email: phoneToEmail(clean),
    password,
    options: { data: { phone: clean, invite_code: code } },
  });
  if (error) throw new Error(friendlyError(error.message));
  if (!data.session || !data.user) throw new Error(friendlyError("email not confirmed"));
  const user = await fetchProfile(data.user.id);
  if (!user) throw new Error("Account created but the profile is missing. Did you run the database SQL?");
  currentUser = user;
  return user;
}

export async function login(phone: string, password: string): Promise<DemoUser> {
  const { data, error } = await supabase.auth.signInWithPassword({ email: phoneToEmail(phone), password });
  if (error) throw new Error(friendlyError(error.message));
  const user = await fetchProfile(data.user.id);
  if (!user) throw new Error("No profile found for this account.");
  await supabase.rpc("touch_last_login");
  currentUser = user;
  return user;
}

/** Loads the signed-in member (or null). Call once when the app opens. */
export async function loadCurrentUser(): Promise<DemoUser | null> {
  const { data } = await supabase.auth.getSession();
  const session = data.session;
  currentUser = session ? await fetchProfile(session.user.id) : null;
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

export function maskPhone(phone: string) {
  return phone.length > 6 ? `${phone.slice(0, 4)}****${phone.slice(-3)}` : phone;
}
