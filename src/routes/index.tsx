import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Check, Eye, EyeOff } from "lucide-react";
import { isValidEmail, loadCurrentUser, login, register, sendPasswordReset } from "@/lib/demo-session";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Get Started" },
      { name: "description", content: "Log in or create your account." },
    ],
  }),
  component: AuthPage,
});

type Mode = "login" | "register";
type Lang = "en" | "ur";

const t = {
  en: {
    header: "Get Started",
    register: "Create your account",
    login: "Log in to your account",
    email: "Email",
    emailPlaceholder: "yourname@gmail.com",
    password: "Password",
    confirm: "Confirm Password",
    invite: "Invite Code",
    agree: "I certify that I am 18 years of age or older, and I agree to the User",
    agreement: "Agreement",
    and: "and",
    privacy: "Privacy policy",
    join: "Join now",
    signIn: "Log in",
    haveAccount: "Already have an account?",
    noAccount: "Don't have an account?",
    toLogin: "Log in",
    toRegister: "Sign up",
    forgot: "Forgot password?",
    wait: "Please wait…",
    checkEmail: "Account created! We sent a confirmation link to your email. Open it, then log in.",
    resetSent: "Password reset link sent. Check your email.",
    enterEmailFirst: "Enter your email above first.",
  },
  ur: {
    header: "شروع کریں",
    register: "اپنا اکاؤنٹ بنائیں",
    login: "اپنے اکاؤنٹ میں لاگ اِن کریں",
    email: "ای میل",
    emailPlaceholder: "yourname@gmail.com",
    password: "پاس ورڈ",
    confirm: "پاس ورڈ کی تصدیق",
    invite: "دعوتی کوڈ",
    agree: "میں تصدیق کرتا/کرتی ہوں کہ میری عمر 18 سال یا زیادہ ہے اور میں متفق ہوں",
    agreement: "صارف معاہدہ",
    and: "اور",
    privacy: "پرائیویسی پالیسی",
    join: "ابھی شامل ہوں",
    signIn: "لاگ اِن",
    haveAccount: "پہلے سے اکاؤنٹ ہے؟",
    noAccount: "اکاؤنٹ نہیں ہے؟",
    toLogin: "لاگ اِن",
    toRegister: "سائن اَپ",
    forgot: "پاس ورڈ بھول گئے؟",
    wait: "انتظار کریں…",
    checkEmail: "اکاؤنٹ بن گیا! ہم نے آپ کی ای میل پر تصدیقی لنک بھیجا ہے۔ اسے کھولیں، پھر لاگ اِن کریں۔",
    resetSent: "پاس ورڈ ری سیٹ لنک بھیج دیا گیا۔ اپنی ای میل دیکھیں۔",
    enterEmailFirst: "پہلے اوپر اپنی ای میل لکھیں۔",
  },
} as const;

function AuthPage() {
  const navigate = useNavigate();
  const [lang, setLang] = useState<Lang>("en");
  const [mode, setMode] = useState<Mode>("register");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [invite, setInvite] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [agree, setAgree] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const s = t[lang];

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const code = params.get("invite") ?? params.get("promo");
    if (code) setInvite(code);
    if (params.get("mode") === "login") setMode("login");
    loadCurrentUser().then((u) => {
      if (u) navigate({ to: "/home" });
    });
  }, [navigate]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setNotice("");
    if (!isValidEmail(email)) return setError("Enter a valid email, e.g. yourname@gmail.com.");
    if (password.length < 6) return setError("Password must be at least 6 characters.");
    if (mode === "register") {
      if (password !== confirm) return setError("Passwords do not match.");
      if (!agree) return setError("Please accept the User Agreement and Privacy policy.");
    }
    setBusy(true);
    try {
      if (mode === "register") {
        const result = await register(email, password, invite);
        if (result.needsConfirmation) {
          setMode("login");
          setPassword("");
          setConfirm("");
          setNotice(s.checkEmail);
          return;
        }
      } else {
        await login(email, password);
      }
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
    setNotice("");
  };

  async function onForgot() {
    setError("");
    setNotice("");
    if (!isValidEmail(email)) return setError(s.enterEmailFirst);
    setBusy(true);
    try {
      await sendPasswordReset(email);
      setNotice(s.resetSent);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main
      dir={lang === "ur" ? "rtl" : "ltr"}
      className="min-h-screen bg-[linear-gradient(#daffea_0%,#f5f5f5_26%)] pb-10 text-[14px] text-[#304a43]"
      style={{ fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif" }}
    >
      <div className="w-full">
        <header className="flex h-[46px] items-center justify-center pt-4">
          <h1 className="text-[18px] font-bold">{s.header}</h1>
        </header>

        <div className="mt-3 flex justify-center gap-2" role="group" aria-label="Language">
          {(["en", "ur"] as const).map((l) => (
            <button
              key={l}
              type="button"
              aria-pressed={lang === l}
              onClick={() => setLang(l)}
              className={`h-[30px] rounded-[18px] border px-[18px] text-[14px] ${
                lang === l ? "border-[#34935b] bg-[#34935b] text-white" : "border-[#d9efe4] bg-white text-[#304a43]"
              }`}
            >
              {l === "en" ? "English" : "اردو"}
            </button>
          ))}
        </div>

        <div className="mt-3 flex justify-center">
          {/* Replace with your own logo image later */}
          <div className="flex h-[104px] w-[104px] items-center justify-center rounded-[18px] bg-[#1f6b40] text-[40px] font-black text-white">
            M
          </div>
        </div>

        <h2 className="mx-4 mt-5 mb-4 text-[22px] font-normal">{mode === "register" ? s.register : s.login}</h2>

        <form onSubmit={onSubmit}>
          <div className="mx-4 overflow-hidden rounded-[8px] bg-white">
            <Field label={s.email}>
              <input
                type="email"
                inputMode="email"
                autoComplete="email"
                autoCapitalize="none"
                spellCheck={false}
                placeholder={s.emailPlaceholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent text-[16px] text-[#304a43] outline-none placeholder:text-[#c8c9cc]"
              />
            </Field>
            <Field label={s.password}>
              <input
                type={showPw ? "text" : "password"}
                autoComplete={mode === "login" ? "current-password" : "new-password"}
                placeholder="XXXXXXXXXX"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent text-[16px] text-[#304a43] outline-none placeholder:text-[#c8c9cc]"
              />
              <EyeButton shown={showPw} onClick={() => setShowPw((v) => !v)} />
            </Field>
            {mode === "register" && (
              <>
                <Field label={s.confirm}>
                  <input
                    type={showConfirm ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="XXXXXXXXXX"
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    className="w-full bg-transparent text-[16px] text-[#304a43] outline-none placeholder:text-[#c8c9cc]"
                  />
                  <EyeButton shown={showConfirm} onClick={() => setShowConfirm((v) => !v)} />
                </Field>
                <Field label={s.invite} last>
                  <input
                    placeholder="XXXXXXXXXX"
                    value={invite}
                    onChange={(e) => setInvite(e.target.value)}
                    className="w-full bg-transparent text-[16px] text-[#304a43] outline-none placeholder:text-[#c8c9cc]"
                  />
                </Field>
              </>
            )}
          </div>

          {mode === "register" ? (
            <label className="mx-4 mt-4 flex items-start gap-2 text-[12px] leading-5 text-[#304a43]">
              <button
                type="button"
                role="checkbox"
                aria-checked={agree}
                onClick={() => setAgree((v) => !v)}
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-[2px] border ${
                  agree ? "border-[#34935b] bg-[#34935b] text-white" : "border-[#c8c9cc] bg-white"
                }`}
              >
                {agree && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
              </button>
              <span>
                {s.agree} <button type="button" className="mx-1 text-[#34935b]">{s.agreement}</button> {s.and}{" "}
                <button type="button" className="mx-1 text-[#34935b]">{s.privacy}</button>
              </span>
            </label>
          ) : (
            <div className="mx-4 mt-3 flex justify-end">
              <button type="button" onClick={onForgot} disabled={busy} className="text-[12px] text-[#34935b]">{s.forgot}</button>
            </div>
          )}

          {notice && <p className="mx-4 mt-3 rounded-[8px] bg-[#e8f7ee] px-3 py-2 text-[12px] text-[#1f6b40]">{notice}</p>}
          {error && <p className="mx-4 mt-3 rounded-[8px] bg-[#fdecec] px-3 py-2 text-[12px] text-[#ee0a24]">{error}</p>}

          <div className="mx-4 mt-4">
            <button
              disabled={busy}
              className="h-11 w-full rounded-[999px] border border-[#34935b] bg-[#34935b] text-[14px] text-white active:opacity-90 disabled:opacity-60"
            >
              {busy ? s.wait : mode === "register" ? s.join : s.signIn}
            </button>
          </div>
        </form>

        <p className="mt-5 text-center text-[13px] text-[#6b7d77]">
          {mode === "register" ? s.haveAccount : s.noAccount}{" "}
          <button
            type="button"
            onClick={() => switchMode(mode === "register" ? "login" : "register")}
            className="font-semibold text-[#34935b]"
          >
            {mode === "register" ? s.toLogin : s.toRegister}
          </button>
        </p>
      </div>
    </main>
  );
}

function Field({ label, children, last = false }: { label: string; children: ReactNode; last?: boolean }) {
  return (
    <div className={`px-4 pt-[10px] pb-[11px] ${last ? "" : "border-b border-[#ebedf0]"}`}>
      <label className="mb-2 block text-[14px] font-semibold text-[#304a43]">{label}</label>
      <div className="flex items-center gap-2 rounded-[8px] border border-[#d9efe4] bg-white/70 px-[10px] py-[8px] focus-within:border-[#34935b]">
        {children}
      </div>
    </div>
  );
}

function EyeButton({ shown, onClick }: { shown: boolean; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} aria-label="Show password" className="text-[#6b7d77]">
      {shown ? <Eye className="h-5 w-5" /> : <EyeOff className="h-5 w-5" />}
    </button>
  );
}
