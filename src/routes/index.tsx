import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, Eye, EyeOff, ShieldCheck } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

type Language = "en" | "ur";
type FormMode = "register" | "login";

const copy = {
  en: {
    language: "Choose language",
    english: "English",
    urdu: "اردو",
    preview: "PREVIEW ONLY",
    headline: "Money, made a little simpler.",
    introduction: "A calm place to begin. Create an account or sign in to explore this demo.",
    createTitle: "Create your account",
    loginTitle: "Welcome back",
    createSubtitle: "A few details and you’re ready to go.",
    loginSubtitle: "Sign in to continue to your account preview.",
    safeNotice: "Demo only — never enter a real password. Nothing is sent or saved.",
    registerTab: "Sign up",
    loginTab: "Log in",
    phone: "Mobile number",
    phonePlaceholder: "03XX XXX XXXX",
    password: "Password",
    confirmPassword: "Confirm password",
    passwordPlaceholder: "Enter a demo password",
    confirmPlaceholder: "Type it once more",
    promo: "Invitation code",
    promoPlaceholder: "Optional code",
    passwordShow: "Show password",
    passwordHide: "Hide password",
    previewAgreement: "I understand this preview does not save my details.",
    submitRegister: "Create preview account",
    submitLogin: "Continue to preview",
    haveAccount: "Already have an account?",
    needAccount: "New here?",
    switchToLogin: "Log in",
    switchToRegister: "Create an account",
    demoMessage: "This is only a preview. No account was created and no details were sent or saved.",
    footer: "A fictional account experience · Nothing is stored",
  },
  ur: {
    language: "زبان منتخب کریں",
    english: "English",
    urdu: "اردو",
    preview: "صرف پیش منظر",
    headline: "آپ کے پیسوں کا آسان انداز۔",
    introduction: "اپنا اکاؤنٹ بنائیں یا اس ڈیمو میں سائن اِن کریں۔",
    createTitle: "اپنا اکاؤنٹ بنائیں",
    loginTitle: "خوش آمدید",
    createSubtitle: "چند تفصیلات کے بعد آپ تیار ہیں۔",
    loginSubtitle: "اپنے اکاؤنٹ کے پیش منظر کے لیے سائن اِن کریں۔",
    safeNotice: "صرف ڈیمو — اصلی پاس ورڈ استعمال نہ کریں۔ کچھ بھی بھیجا یا محفوظ نہیں ہوتا۔",
    registerTab: "سائن اَپ",
    loginTab: "لاگ اِن",
    phone: "موبائل نمبر",
    phonePlaceholder: "03XX XXX XXXX",
    password: "پاس ورڈ",
    confirmPassword: "پاس ورڈ دوبارہ درج کریں",
    passwordPlaceholder: "ڈیمو پاس ورڈ درج کریں",
    confirmPlaceholder: "ایک بار پھر درج کریں",
    promo: "دعوتی کوڈ",
    promoPlaceholder: "اختیاری کوڈ",
    passwordShow: "پاس ورڈ دکھائیں",
    passwordHide: "پاس ورڈ چھپائیں",
    previewAgreement: "میں سمجھتا/سمجھتی ہوں کہ یہ پیش منظر میری تفصیلات محفوظ نہیں کرتا۔",
    submitRegister: "ڈیمو اکاؤنٹ بنائیں",
    submitLogin: "پیش منظر جاری رکھیں",
    haveAccount: "پہلے سے اکاؤنٹ ہے؟",
    needAccount: "نئے ہیں؟",
    switchToLogin: "لاگ اِن کریں",
    switchToRegister: "اکاؤنٹ بنائیں",
    demoMessage: "یہ صرف پیش منظر ہے۔ اکاؤنٹ نہیں بنا اور کوئی تفصیل بھیجی یا محفوظ نہیں ہوئی۔",
    footer: "فرضی اکاؤنٹ کا تجربہ · کوئی معلومات محفوظ نہیں ہوتیں",
  },
} as const;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Minta — Preview account" },
      {
        name: "description",
        content: "A preview-only account sign-up and login experience.",
      },
      { property: "og:title", content: "Minta — Preview account" },
      {
        property: "og:description",
        content: "A preview-only account sign-up and login experience.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  const [language, setLanguage] = useState<Language>("ur");
  const [mode, setMode] = useState<FormMode>("register");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [promoCode, setPromoCode] = useState("");
  const [notice, setNotice] = useState("");
  const t = copy[language];
  const isUrdu = language === "ur";

  useEffect(() => {
    const regularPromo = new URLSearchParams(window.location.search).get("promo");
    const hashQuery = window.location.hash.split("?")[1];
    const hashPromo = hashQuery ? new URLSearchParams(hashQuery).get("promo") : null;
    const code = regularPromo ?? hashPromo;

    if (code) setPromoCode(code);
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(t.demoMessage);
  }

  function changeMode(nextMode: FormMode) {
    setMode(nextMode);
    setNotice("");
    setPasswordVisible(false);
  }

  return (
    <main className="account-shell" lang={language} dir={isUrdu ? "rtl" : "ltr"}>
      <header className="site-header">
        <button
          className="brand-lockup"
          type="button"
          onClick={() => changeMode("register")}
          aria-label="Minta home"
        >
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className="brand-name">minta<span className="brand-period">.</span></span>
        </button>

        <div className="language-switch" role="group" aria-label={t.language}>
          <button
            type="button"
            className={language === "en" ? "language-option is-active" : "language-option"}
            aria-pressed={language === "en"}
            onClick={() => setLanguage("en")}
          >
            {t.english}
          </button>
          <button
            type="button"
            className={language === "ur" ? "language-option is-active" : "language-option"}
            aria-pressed={language === "ur"}
            onClick={() => setLanguage("ur")}
          >
            {t.urdu}
          </button>
        </div>
      </header>

      <div className="account-content">
        <section className="welcome-copy" aria-labelledby="page-title">
          <div className="preview-label">
            <span className="preview-dot" aria-hidden="true" />
            {t.preview}
          </div>
          <h1 id="page-title">{t.headline}</h1>
          <p>{t.introduction}</p>
        </section>

        <section className="form-card" aria-labelledby="form-title">
          <div className="form-card-heading">
            <div className="form-card-icon" aria-hidden="true">
              <ShieldCheck size={19} strokeWidth={1.8} />
            </div>
            <div>
              <p className="form-eyebrow">{t.preview}</p>
              <h2 id="form-title">{mode === "register" ? t.createTitle : t.loginTitle}</h2>
              <p className="form-subtitle">
                {mode === "register" ? t.createSubtitle : t.loginSubtitle}
              </p>
            </div>
          </div>

          <div className="mode-tabs" role="tablist" aria-label={t.language}>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "register"}
              className={mode === "register" ? "mode-tab is-selected" : "mode-tab"}
              onClick={() => changeMode("register")}
            >
              {t.registerTab}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "login"}
              className={mode === "login" ? "mode-tab is-selected" : "mode-tab"}
              onClick={() => changeMode("login")}
            >
              {t.loginTab}
            </button>
          </div>

          <div className="safety-note" role="note">
            <ShieldCheck size={17} aria-hidden="true" />
            <span>{t.safeNotice}</span>
          </div>

          {notice && (
            <p className="submit-notice" role="status" aria-live="polite">
              {notice}
            </p>
          )}

          <form className="account-form" onSubmit={handleSubmit}>
            <div className="field-group">
              <label htmlFor="mobile-number">{t.phone}</label>
              <input
                id="mobile-number"
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder={t.phonePlaceholder}
                required
              />
            </div>

            <div className="field-group">
              <label htmlFor="password">{t.password}</label>
              <div className="password-control">
                <input
                  id="password"
                  name="password"
                  type={passwordVisible ? "text" : "password"}
                  autoComplete={mode === "register" ? "new-password" : "current-password"}
                  placeholder={t.passwordPlaceholder}
                  required
                />
                <button
                  className="visibility-toggle"
                  type="button"
                  aria-label={passwordVisible ? t.passwordHide : t.passwordShow}
                  onClick={() => setPasswordVisible((visible) => !visible)}
                >
                  {passwordVisible ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            {mode === "register" && (
              <>
                <div className="field-group">
                  <label htmlFor="confirm-password">{t.confirmPassword}</label>
                  <div className="password-control">
                    <input
                      id="confirm-password"
                      name="confirmPassword"
                      type={passwordVisible ? "text" : "password"}
                      autoComplete="new-password"
                      placeholder={t.confirmPlaceholder}
                      required
                    />
                    <button
                      className="visibility-toggle"
                      type="button"
                      aria-label={passwordVisible ? t.passwordHide : t.passwordShow}
                      onClick={() => setPasswordVisible((visible) => !visible)}
                    >
                      {passwordVisible ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </div>
                </div>

                <div className="field-group">
                  <label htmlFor="promo-code">{t.promo}</label>
                  <input
                    id="promo-code"
                    name="promo"
                    type="text"
                    autoCapitalize="characters"
                    autoComplete="off"
                    placeholder={t.promoPlaceholder}
                    value={promoCode}
                    onChange={(event) => setPromoCode(event.currentTarget.value)}
                  />
                </div>

                <label className="preview-consent" htmlFor="preview-consent">
                  <input id="preview-consent" name="previewConsent" type="checkbox" required />
                  <span>{t.previewAgreement}</span>
                </label>
              </>
            )}

            <button className="submit-button" type="submit">
              <span>{mode === "register" ? t.submitRegister : t.submitLogin}</span>
              <ArrowRight size={17} aria-hidden="true" />
            </button>
          </form>

          <div className="mode-switch">
            <span>{mode === "register" ? t.haveAccount : t.needAccount}</span>
            <button
              type="button"
              onClick={() => changeMode(mode === "register" ? "login" : "register")}
            >
              {mode === "register" ? t.switchToLogin : t.switchToRegister}
            </button>
          </div>
        </section>

        <p className="page-footer">{t.footer}</p>
      </div>
    </main>
  );
}
