// Demo-only accounts kept in this browser's localStorage. No database, nothing sent anywhere.
// Replace with real Supabase auth later.

export type DemoUser = { uid: string; phone: string; nickname: string; joinedAt: string };

const ACCOUNTS_KEY = "demo_accounts";
const SESSION_KEY = "demo_session";

type StoredAccount = DemoUser & { passwordHash: string };

const isBrowser = () => typeof window !== "undefined";

async function hash(text: string) {
  const data = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function readAccounts(): StoredAccount[] {
  if (!isBrowser()) return [];
  try {
    return JSON.parse(localStorage.getItem(ACCOUNTS_KEY) ?? "[]") as StoredAccount[];
  } catch {
    return [];
  }
}

export function normalizePhone(phone: string) {
  return phone.replace(/\D/g, "");
}

export async function registerDemo(phone: string, password: string): Promise<DemoUser> {
  const clean = normalizePhone(phone);
  const accounts = readAccounts();
  if (accounts.some((a) => a.phone === clean)) throw new Error("This number is already registered. Please log in.");
  const user: DemoUser = {
    uid: String(100000 + Math.floor(Math.random() * 900000)),
    phone: clean,
    nickname: `Member${clean.slice(-4)}`,
    joinedAt: new Date().toISOString(),
  };
  accounts.push({ ...user, passwordHash: await hash(password) });
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  return user;
}

export async function loginDemo(phone: string, password: string): Promise<DemoUser> {
  const clean = normalizePhone(phone);
  const account = readAccounts().find((a) => a.phone === clean);
  if (!account || account.passwordHash !== (await hash(password))) throw new Error("Wrong mobile number or password.");
  const { passwordHash: _ignored, ...user } = account;
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  return user;
}

export function getDemoUser(): DemoUser | null {
  if (!isBrowser()) return null;
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as DemoUser) : null;
  } catch {
    return null;
  }
}

export function logoutDemo() {
  if (isBrowser()) localStorage.removeItem(SESSION_KEY);
}

export function maskPhone(phone: string) {
  return phone.length > 6 ? `${phone.slice(0, 4)}****${phone.slice(-3)}` : phone;
}
