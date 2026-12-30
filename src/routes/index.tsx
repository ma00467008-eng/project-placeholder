import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff, Lock, Phone, Ticket } from "lucide-react";
import { getDemoUser, loginDemo, registerDemo } from "@/lib/demo-session";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sign in" },
      { name: "description", content: "Log in or create your account." },
    ],
  }),
  component: AuthPage,
});

type Mode = "login" | "register";

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<Mode>("login");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [invite, setInvite] = useState("");
  const [show, setShow] = useState(false);
  const [agree, setAgree] = useState(true);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const code = params.get("invite") ?? params.get("promo");
    if (code) {
      setInvite(code);
      setMode("register");
    }
    if (getDemoUser()) navigate({ to: "/home" });
  }, [navigate]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    if (!/^03\d{9}$/.test(phone.replace(/\D/g, ""))) return setError("Enter a valid mobile number, e.g. 03XXXXXXXXX.");
    if (password.length < 6) return setError("Password must be at least 6 characters.");
    if (mode === "register") {
      if (password !== confirm) return setError("Passwords do not match.");
      if (!agree) return setError("Please accept the terms to continue.");
    }
    setBusy(true);
    try {
      if (mode === "register") await registerDemo(phone, password);
      else await loginDemo(phone, password);
      navigate({ to: "/home" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  const switchMode = (m: Mode) => {
    setMode(m);
    setError("");
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#dff3ea] via-[#eef5f2] to-[#f5f7f6] px-4 pb-10 pt-12 text-[#1f2d27]">
      <div className="mx-auto w-full max-w-[420px]">
        <div className="mb-8 flex flex-col items-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#34c77b] to-[#14a35c] text-2xl font-black text-white shadow-lg shadow-[#14a35c]/30">
            M
          </div>
          <h1 className="mt-4 text-2xl font-bold">{mode === "login" ? "Welcome back" : "Create account"}</h1>
          <p className="mt-1 text-sm text-[#6b7c74]">
            {mode === "login" ? "Log in with your mobile number" : "Register with your mobile number"}
          </p>
        </div>

        <div className="mb-5 grid grid-cols-2 rounded-full bg-white/70 p-1 shadow-sm">
          {(["login", "register"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => switchMode(m)}
              className={`rounded-full py-2.5 text-sm font-semibold transition ${
                mode === m ? "bg-[#1fb26a] text-white shadow" : "text-[#6b7c74]"
              }`}
            >
              {m === "login" ? "Log in" : "Sign up"}
            </button>
          ))}
        </div>

        <form onSubmit={onSubmit} className="space-y-3 rounded-3xl bg-white p-5 shadow-[0_8px_30px_rgba(20,80,50,0.08)]">
          <Field icon={<Phone className="h-4 w-4" />}>
            <span className="border-r border-[#e3ebe7] pr-2 text-sm font-medium text-[#1f2d27]">+92</span>
            <input
              inputMode="numeric"
              autoComplete="tel"
              placeholder="Mobile number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-transparent text-sm outline-none placeholder:text-[#a3b1aa]"
            />
          </Field>

          <Field icon={<Lock className="h-4 w-4" />}>
            <input
              type={show ? "text" : "password"}
              autoComplete={mode === "login" ? "current-password" : "new-password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-transparent text-sm outline-none placeholder:text-[#a3b1aa]"
            />
            <button type="button" onClick={() => setShow((s) => !s)} className="text-[#8a9a92]" aria-label="Show password">
              {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </Field>

          {mode === "register" && (
            <>
              <Field icon={<Lock className="h-4 w-4" />}>
                <input
                  type={show ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Confirm password"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  className="w-full bg-transparent text-sm outline-none placeholder:text-[#a3b1aa]"
                />
              </Field>
              <Field icon={<Ticket className="h-4 w-4" />}>
                <input
                  placeholder="Invitation code (optional)"
                  value={invite}
                  onChange={(e) => setInvite(e.target.value)}
                  className="w-full bg-transparent text-sm outline-none placeholder:text-[#a3b1aa]"
                />
              </Field>
              <label className="flex items-center gap-2 px-1 pt-1 text-xs text-[#6b7c74]">
                <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="h-4 w-4 accent-[#1fb26a]" />
                I agree to the Terms of Service and Privacy Policy
              </label>
            </>
          )}

          {mode === "login" && (
            <div className="flex justify-end px-1">
              <button type="button" className="text-xs font-medium text-[#1fb26a]">
                Forgot password?
              </button>
            </div>
          )}

          {error && <p className="rounded-xl bg-[#fdeceb] px-3 py-2 text-xs text-[#c2413a]">{error}</p>}

          <button
            disabled={busy}
            className="mt-2 w-full rounded-full bg-gradient-to-r from-[#34c77b] to-[#14a35c] py-3.5 text-sm font-bold text-white shadow-lg shadow-[#14a35c]/25 transition active:scale-[0.98] disabled:opacity-60"
          >
            {busy ? "Please wait…" : mode === "login" ? "Log in" : "Create account"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[#6b7c74]">
          {mode === "login" ? "New here? " : "Already have an account? "}
          <button type="button" onClick={() => switchMode(mode === "login" ? "register" : "login")} className="font-semibold text-[#1fb26a]">
            {mode === "login" ? "Create an account" : "Log in"}
          </button>
        </p>
      </div>
    </main>
  );
}

function Field({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-[#e3ebe7] bg-[#f6f9f7] px-4 py-3.5 focus-within:border-[#1fb26a] focus-within:bg-white">
      <span className="text-[#1fb26a]">{icon}</span>
      {children}
    </div>
  );
}
