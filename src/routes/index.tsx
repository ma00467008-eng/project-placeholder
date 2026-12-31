import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Check, Eye, EyeOff, Lock, Mail, ShieldCheck, Ticket } from "lucide-react";
import { Logo } from "@/components/app/PageHeader";
import { isValidEmail, loadCurrentUser, login, register, sendPasswordReset } from "@/lib/demo-session";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NOVA PLAY — Log in" },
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
    register: "Register",
    login: "Log in",
    registerSub: "Please register with your email",
    loginSub: "Please log in with your email",
    loginSub2: "If you forget your password, tap Forgot password below",
    tab: "Email",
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
    register: "رجسٹر",
    login: "لاگ اِن",
    registerSub: "براہ کرم اپنی ای میل سے رجسٹر کریں",
    loginSub: "براہ کرم اپنی ای میل سے لاگ اِن کریں",
    loginSub2: "پاس ورڈ بھول گئے تو نیچے دیے گئے بٹن پر ٹیپ کریں",
    tab: "ای میل",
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

  const input = "w-full bg-transparent text-[15px] text-[#04060a] outline-none placeholder:text-[#bec6d4]";

  return (
    <main
      dir={lang === "ur" ? "rtl" : "ltr"}
      className="min-h-screen bg-[#ebf2fb] pb-10 text-[14px] text-[#04060a]"
      style={{ fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif" }}
    >
      {/* Blue gradient header */}
      <header className="bg-[linear-gradient(90deg,#434fee_0%,#4183f8_100%)] px-5 pt-3 pb-8 text-white">
        <div className="flex items-center justify-between">
          <span className="w-[72px]" />
          <Logo light size="sm" />
          <button
            type="button"
            onClick={() => setLang(lang === "en" ? "ur" : "en")}
            className="flex h-7 w-[72px] items-center justify-center rounded-full bg-white/20 text-[12px] font-semibold"
          >
            {lang === "en" ? "EN ▾" : "اردو ▾"}
          </button>
        </div>
        <h1 className="mt-5 text-[18px] font-bold">{mode === "register" ? s.register : s.login}</h1>
        <p className="mt-2 text-[12px] leading-[16px] opacity-95">{mode === "register" ? s.registerSub : s.loginSub}</p>
        {mode === "login" && <p className="text-[12px] leading-[16px] opacity-95">{s.loginSub2}</p>}
      </header>

      <div className="px-5">
        {/* Tab */}
        <div className="flex flex-col items-center border-b-2 border-[#436df4] pt-3 pb-2 text-[#436df4]">
          <Mail className="h-6 w-6" />
          <span className="mt-1 text-[15px] font-bold">{s.tab}</span>
        </div>

        <form onSubmit={onSubmit} className="mt-5 space-y-5">
          <Field label={s.email} icon={<Mail className="h-4 w-4" />}>
            <input
              type="email"
              inputMode="email"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              placeholder={s.emailPlaceholder}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={input}
            />
          </Field>
          <Field label={s.password} icon={<Lock className="h-4 w-4" />}>
            <input
              type={showPw ? "text" : "password"}
              autoComplete={mode === "login" ? "current-password" : "new-password"}
              placeholder={s.password}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={input}
            />
            <EyeButton shown={showPw} onClick={() => setShowPw((v) => !v)} />
          </Field>
          {mode === "register" && (
            <>
              <Field label={s.confirm} icon={<ShieldCheck className="h-4 w-4" />}>
                <input
                  type={showConfirm ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder={s.confirm}
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  className={input}
                />
                <EyeButton shown={showConfirm} onClick={() => setShowConfirm((v) => !v)} />
              </Field>
              <Field label={s.invite} icon={<Ticket className="h-4 w-4" />}>
                <input placeholder="Optional" value={invite} onChange={(e) => setInvite(e.target.value)} className={input} />
              </Field>
            </>
          )}

          {mode === "register" ? (
            <label className="flex items-start gap-2 text-[12px] leading-5 text-[#70798b]">
              <button
                type="button"
                role="checkbox"
                aria-checked={agree}
                onClick={() => setAgree((v) => !v)}
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                  agree ? "border-[#436df4] bg-[#436df4] text-white" : "border-[#bec6d4] bg-white"
                }`}
              >
                {agree && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
              </button>
              <span>
                {s.agree} <button type="button" className="text-[#fb5b5b]">【{s.agreement}】</button> {s.and}{" "}
                <button type="button" className="text-[#fb5b5b]">【{s.privacy}】</button>
              </span>
            </label>
          ) : (
            <div className="flex justify-end">
              <button type="button" onClick={onForgot} disabled={busy} className="text-[12px] text-[#436df4]">{s.forgot}</button>
            </div>
          )}

          {notice && <p className="rounded-[8px] bg-[#dbeaff] px-3 py-2 text-[12px] text-[#2b4fd6]">{notice}</p>}
          {error && <p className="rounded-[8px] bg-[#ffebec] px-3 py-2 text-[12px] text-[#fd565c]">{error}</p>}

          <div className="space-y-4 px-5 pt-2">
            <button
              disabled={busy}
              className="h-11 w-full rounded-full bg-[linear-gradient(90deg,#434fee_0%,#4183f8_100%)] text-[17px] font-bold tracking-[2px] text-white shadow-[0_6px_14px_rgba(67,109,244,.35)] active:opacity-90 disabled:opacity-60"
            >
              {busy ? s.wait : mode === "register" ? s.register : s.signIn}
            </button>
            <button
              type="button"
              onClick={() => switchMode(mode === "register" ? "login" : "register")}
              className="h-11 w-full rounded-full border border-[#436df4] bg-transparent text-[13px] tracking-[1px] text-[#70798b]"
            >
              {mode === "register" ? s.haveAccount : s.noAccount}{" "}
              <span className="ml-1 text-[16px] font-bold text-[#436df4]">{mode === "register" ? s.toLogin : s.toRegister}</span>
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}

function Field({ label, icon, children }: { label: string; icon: ReactNode; children: ReactNode }) {
  return (
    <div>
      <label className="mb-2.5 flex items-center gap-2 text-[15px] text-[#04060a]">
        <span className="flex h-6 w-6 items-center justify-center rounded-[6px] bg-[linear-gradient(180deg,#6d8df8,#436df4)] text-white">{icon}</span>
        {label}
      </label>
      <div className="flex h-[46px] items-center gap-2 rounded-[8px] border border-transparent bg-white px-3 focus-within:border-[#436df4]">
        {children}
      </div>
    </div>
  );
}

function EyeButton({ shown, onClick }: { shown: boolean; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} aria-label="Show password" className="text-[#bec6d4]">
      {shown ? <Eye className="h-5 w-5" /> : <EyeOff className="h-5 w-5" />}
    </button>
  );
}
