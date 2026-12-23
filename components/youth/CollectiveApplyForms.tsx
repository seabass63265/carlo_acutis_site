"use client";
import { useState } from "react";
import { useTranslations } from "next-intl";

const inputClass =
  "w-full bg-white border border-navy/15 rounded-sm px-4 py-3 text-navy placeholder:text-navy/30 focus:outline-none focus:border-navy/40 transition-colors";
const labelClass = "text-sm font-semibold text-navy";
const fieldWrap = "flex flex-col gap-2";

function SubmittedPanel({ title, body, onReset }: { title: string; body: string; onReset: () => void }) {
  return (
    <div className="py-6">
      <div className="text-gold-dark text-3xl mb-3">✓</div>
      <p className="font-serif text-xl font-semibold text-navy mb-2">{title}</p>
      <p className="text-navy/60 text-sm leading-relaxed mb-5">{body}</p>
      <button onClick={onReset} className="text-gold-dark text-sm font-semibold hover:text-navy transition-colors">
        ←
      </button>
    </div>
  );
}

function TeenPortal() {
  const t = useTranslations("youth.join.teenPortal");
  const tForm = useTranslations("youth.join");
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const safeguards = t.raw("safeguards") as string[];

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setSending(true);
    setError(null);
    const data = Object.fromEntries(new FormData(form));
    try {
      const res = await fetch("/api/collective-apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, ageGroup: "14-17" }),
      });
      if (!res.ok) throw new Error("Request failed");
      form.reset();
      setSubmitted(true);
    } catch {
      setError(tForm("formError"));
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="bg-white rounded-sm p-7 sm:p-8">
      <span className="inline-block bg-blue-50 text-blue-700 text-[10px] font-bold tracking-[0.1em] uppercase px-3 py-1.5 rounded-full mb-4">
        {t("badge")}
      </span>
      <p className="font-serif text-2xl font-semibold text-navy mb-4">{t("title")}</p>

      {submitted ? (
        <SubmittedPanel title={tForm("formSentTitle")} body={tForm("formSentBody")} onReset={() => setSubmitted(false)} />
      ) : (
        <>
          <p className="text-navy/65 text-sm leading-relaxed mb-4">{t("intro")}</p>
          <ul className="space-y-1.5 mb-6 list-disc list-inside text-navy/60 text-sm leading-relaxed">
            {safeguards.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className={fieldWrap}>
              <label className={labelClass}>{t("fields.firstName")}</label>
              <input name="firstName" type="text" required className={inputClass} />
            </div>
            <div className={fieldWrap}>
              <label className={labelClass}>{t("fields.email")}</label>
              <input name="email" type="email" required className={inputClass} />
            </div>
            <div className={fieldWrap}>
              <label className={labelClass}>{t("fields.parentName")}</label>
              <input name="parentName" type="text" required className={inputClass} />
            </div>
            <div className={fieldWrap}>
              <label className={labelClass}>{t("fields.parentEmail")}</label>
              <input name="parentEmail" type="email" required className={inputClass} />
            </div>
            <div className={fieldWrap}>
              <label className={labelClass}>{t("fields.answer")}</label>
              <textarea name="answer" rows={3} required className={`${inputClass} resize-none`} />
            </div>

            {/* Honeypot */}
            <div aria-hidden className="hidden">
              <input name="company" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <p className="text-navy/45 text-xs leading-relaxed">
              {t("note")}{" "}
              <a href="#" className="underline hover:text-navy">
                {t("privacyLink")}
              </a>
            </p>

            {error && <p className="text-sm text-red-700">{error}</p>}

            <button
              type="submit"
              disabled={sending}
              className="w-full bg-gold-dark text-white font-semibold px-6 py-3.5 rounded-sm text-sm tracking-wide hover:bg-gold-dark/90 transition-colors disabled:opacity-60"
            >
              {sending ? tForm("formSending") : t("submit")}
            </button>
          </form>
        </>
      )}
    </div>
  );
}

function AdultPortal() {
  const t = useTranslations("youth.join.adultPortal");
  const tForm = useTranslations("youth.join");
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const locationOptions = t.raw("locationOptions") as string[];

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setSending(true);
    setError(null);
    const data = Object.fromEntries(new FormData(form));
    try {
      const res = await fetch("/api/collective-apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, ageGroup: "18-24" }),
      });
      if (!res.ok) throw new Error("Request failed");
      form.reset();
      setSubmitted(true);
    } catch {
      setError(tForm("formError"));
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="bg-white rounded-sm p-7 sm:p-8">
      <span className="inline-block bg-orange-50 text-gold-dark text-[10px] font-bold tracking-[0.1em] uppercase px-3 py-1.5 rounded-full mb-4">
        {t("badge")}
      </span>
      <p className="font-serif text-2xl font-semibold text-navy mb-4">{t("title")}</p>

      {submitted ? (
        <SubmittedPanel title={tForm("formSentTitle")} body={tForm("formSentBody")} onReset={() => setSubmitted(false)} />
      ) : (
        <>
          <p className="text-navy/65 text-sm leading-relaxed mb-6">{t("intro")}</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className={fieldWrap}>
              <label className={labelClass}>{t("fields.firstName")}</label>
              <input name="firstName" type="text" required className={inputClass} />
            </div>
            <div className={fieldWrap}>
              <label className={labelClass}>{t("fields.email")}</label>
              <input name="email" type="email" required className={inputClass} />
            </div>
            <div className={fieldWrap}>
              <label className={labelClass}>{t("fields.location")}</label>
              <select name="location" required defaultValue="" className={inputClass}>
                {locationOptions.map((opt, i) => (
                  <option key={opt} value={opt} disabled={i === 0}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
            <div className={fieldWrap}>
              <label className={labelClass}>{t("fields.answer")}</label>
              <textarea name="answer" rows={3} required className={`${inputClass} resize-none`} />
            </div>

            {/* Honeypot */}
            <div aria-hidden className="hidden">
              <input name="company" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <p className="text-navy/45 text-xs leading-relaxed">
              {t("note")}{" "}
              <a href="#" className="underline hover:text-navy">
                {t("privacyLink")}
              </a>
            </p>

            {error && <p className="text-sm text-red-700">{error}</p>}

            <button
              type="submit"
              disabled={sending}
              className="w-full bg-gold-dark text-white font-semibold px-6 py-3.5 rounded-sm text-sm tracking-wide hover:bg-gold-dark/90 transition-colors disabled:opacity-60"
            >
              {sending ? tForm("formSending") : t("submit")}
            </button>
          </form>
        </>
      )}
    </div>
  );
}

export default function CollectiveApplyForms() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <TeenPortal />
      <AdultPortal />
    </div>
  );
}
