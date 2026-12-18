import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import AnimateIn from "@/components/shared/AnimateIn";
import FaqAccordion, { type FaqItem } from "@/components/shared/FaqAccordion";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("partner.meta");
  return {
    title: t("title"),
    description: t("description"),
  };
}

const CONTACT_FALLBACK = "/contact";
/* The donation form on this page is a static preview only — per Alba's
   Dec 14 email, the real form/payment processor stay on hold here until
   the site is fully migrated to the .org domain. Every "Donate now" below
   routes to the existing, live /donate page instead of re-implementing
   checkout. "Download the brochure (PDF)" has no real file yet. */
const DONATE_URL = "/donate";

type NeedCard = {
  label: string;
  value: string;
  stat1Label: string;
  stat1Source: string;
  stat2Label: string;
  stat2Source: string;
};
type Column = { title: string; body: string };
type WhatWeDoCard = { label: string; title: string; body: string };
type Tier = { title: string; subtitle: string; body: string };
type GivingCard = { title: string; body: string };

/* ─── Hero ───────────────────────────────────────────────────────────── */
async function Hero() {
  const t = await getTranslations("partner.hero");

  return (
    <section className="bg-navy-dark pt-32 md:pt-44 pb-20 px-6 sm:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div>
          <AnimateIn>
            <p className="text-gold text-[10px] font-semibold tracking-[0.25em] uppercase mb-6">
              {t("eyebrow")}
            </p>
          </AnimateIn>
          <AnimateIn delay={0.08}>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-[1.05] mb-8">
              {t("title1")}
              <br />
              {t("title2")}
              <br />
              {t("title3")}
              <br />
              {t("title4")}
            </h1>
          </AnimateIn>
          <AnimateIn delay={0.15}>
            <p className="text-white/65 text-lg lg:text-xl leading-relaxed mb-10">
              {t("body")}
            </p>
          </AnimateIn>
          <AnimateIn delay={0.22}>
            <div className="flex flex-wrap gap-4">
              <Link
                href={DONATE_URL}
                className="inline-block bg-gold text-navy-dark font-semibold px-8 py-4 rounded-sm text-sm tracking-wide hover:bg-gold-light transition-colors"
              >
                {t("ctaPrimary")}
              </Link>
              <a
                href="#partnership-opportunities"
                className="inline-block border border-white/25 text-white font-semibold px-8 py-4 rounded-sm text-sm tracking-wide hover:border-white/50 transition-colors"
              >
                {t("ctaSecondary")}
              </a>
            </div>
          </AnimateIn>
        </div>

        <AnimateIn delay={0.15} direction="left">
          <div>
            <span className="inline-block bg-gold-dark text-white text-[10px] font-bold tracking-[0.1em] uppercase px-3 py-1.5 rounded-sm mb-3">
              {t("imageTag")}
            </span>
            <div className="relative w-full aspect-[4/3] rounded-sm overflow-hidden bg-navy-light flex items-center justify-center">
              <p className="text-white/40 text-sm px-8 text-center">{t("imageCaption")}</p>
            </div>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}

/* ─── The Need ───────────────────────────────────────────────────────── */
async function Need() {
  const t = await getTranslations("partner.need");
  const cards = t.raw("cards") as NeedCard[];

  return (
    <section className="bg-navy-dark py-24 px-6 sm:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto">
        <AnimateIn>
          <p className="text-gold text-[10px] font-semibold tracking-[0.25em] uppercase mb-5">
            {t("eyebrow")}
          </p>
        </AnimateIn>
        <AnimateIn delay={0.08}>
          <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-white leading-tight mb-6 max-w-3xl">
            {t("title")}
          </h2>
        </AnimateIn>
        <AnimateIn delay={0.14}>
          <p className="text-white/60 text-lg leading-relaxed max-w-3xl mb-14">{t("body")}</p>
        </AnimateIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          {cards.map((card, i) => (
            <AnimateIn key={card.label} delay={i * 0.08}>
              <div className="bg-navy-light/60 border border-white/10 rounded-sm p-7 h-full">
                <p className="text-gold text-[10px] font-semibold tracking-[0.2em] uppercase mb-5">
                  {card.label}
                </p>
                <p className="font-serif text-4xl font-bold text-white mb-4">{card.value}</p>
                <p className="text-white/70 text-sm leading-relaxed">{card.stat1Label}</p>
                <p className="text-white/35 text-xs mt-2 mb-5">{card.stat1Source}</p>
                <div className="border-t border-white/10 pt-5">
                  <p className="text-white/70 text-sm leading-relaxed">
                    {card.stat2Label}
                  </p>
                  <p className="text-white/35 text-xs mt-2">{card.stat2Source}</p>
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>

        <AnimateIn delay={0.24}>
          <div className="bg-gold rounded-sm p-8 sm:p-10 grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-6 sm:gap-10 items-center">
            <p className="font-serif text-6xl sm:text-7xl font-bold text-navy-dark">{t("highlightValue")}</p>
            <div>
              <p className="font-serif text-2xl font-semibold text-navy-dark mb-2">{t("highlightTitle")}</p>
              <p className="text-navy-dark/80 text-base leading-relaxed mb-2">{t("highlightBody")}</p>
              <p className="text-navy-dark/50 text-xs">{t("highlightSource")}</p>
            </div>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}

/* ─── Why We Exist ────────────────────────────────────────────────────── */
async function WhyExist() {
  const t = await getTranslations("partner.whyExist");

  return (
    <section className="bg-navy-dark py-20 px-6 sm:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        <div>
          <AnimateIn>
            <p className="text-gold text-[10px] font-semibold tracking-[0.25em] uppercase mb-5">
              {t("eyebrow")}
            </p>
          </AnimateIn>
          <AnimateIn delay={0.08}>
            <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-white leading-tight">
              {t("title")}
            </h2>
          </AnimateIn>
        </div>
        <div className="space-y-6">
          <AnimateIn delay={0.1}>
            <p className="text-white/70 text-lg leading-relaxed">{t("body1")}</p>
          </AnimateIn>
          <AnimateIn delay={0.16}>
            <p className="text-white font-semibold text-lg leading-relaxed">{t("body2")}</p>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}

/* ─── What We Do ──────────────────────────────────────────────────────── */
async function WhatWeDo() {
  const t = await getTranslations("partner.whatWeDo");
  const cards = t.raw("cards") as WhatWeDoCard[];
  const borderColors = ["border-t-blue-600", "border-t-gold-dark", "border-t-emerald-700"];
  const labelColors = ["text-blue-700", "text-gold-dark", "text-emerald-700"];

  return (
    <section className="bg-white py-24 px-6 sm:px-12 lg:px-24">
      <div className="max-w-5xl mx-auto">
        <AnimateIn>
          <p className="text-gold-dark text-[10px] font-semibold tracking-[0.25em] uppercase mb-5">
            {t("eyebrow")}
          </p>
        </AnimateIn>
        <AnimateIn delay={0.08}>
          <h2 className="font-serif text-4xl lg:text-5xl font-semibold text-navy leading-tight mb-6">
            {t("title")}
          </h2>
        </AnimateIn>
        <AnimateIn delay={0.14}>
          <p className="text-navy/60 text-lg leading-relaxed max-w-2xl mb-14">{t("body")}</p>
        </AnimateIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          {cards.map((card, i) => (
            <AnimateIn key={card.title} delay={i * 0.08}>
              <div className={`bg-white border border-cream-dark border-t-2 rounded-sm p-6 h-full ${borderColors[i]}`}>
                <p className={`text-[10px] font-semibold tracking-[0.2em] uppercase mb-3 ${labelColors[i]}`}>
                  {card.label}
                </p>
                <p className="font-serif text-xl font-semibold text-navy mb-3">{card.title}</p>
                <p className="text-navy/60 text-sm leading-relaxed">{card.body}</p>
              </div>
            </AnimateIn>
          ))}
        </div>

        <AnimateIn delay={0.3}>
          <Link href="/programs" className="text-gold-dark font-semibold hover:text-gold transition-colors">
            {t("link")}
          </Link>
        </AnimateIn>
      </div>
    </section>
  );
}

/* ─── The Impact ──────────────────────────────────────────────────────── */
async function Impact() {
  const t = await getTranslations("partner.impact");
  const columns = t.raw("columns") as Column[];

  return (
    <section className="bg-cream py-24 px-6 sm:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto">
        <AnimateIn>
          <p className="text-gold-dark text-[10px] font-semibold tracking-[0.25em] uppercase mb-5">
            {t("eyebrow")}
          </p>
        </AnimateIn>
        <AnimateIn delay={0.08}>
          <h2 className="font-serif text-4xl lg:text-5xl font-semibold text-navy leading-tight mb-6">
            {t("title")}
          </h2>
        </AnimateIn>
        <AnimateIn delay={0.14}>
          <p className="text-navy/60 text-lg leading-relaxed max-w-2xl mb-16">{t("body")}</p>
        </AnimateIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {columns.map((col, i) => (
            <AnimateIn key={col.title} delay={i * 0.06}>
              <p className="text-gold-dark text-[11px] font-semibold tracking-[0.15em] uppercase mb-3">
                {col.title}
              </p>
              <p className="text-navy/60 text-sm leading-relaxed">{col.body}</p>
            </AnimateIn>
          ))}
        </div>

        <AnimateIn delay={0.2}>
          <div className="bg-navy-dark rounded-sm p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10 justify-between">
            <div>
              <p className="text-gold text-[10px] font-semibold tracking-[0.2em] uppercase mb-3">
                {t("visionEyebrow")}
              </p>
              <p className="font-serif text-2xl lg:text-3xl font-semibold text-white leading-snug max-w-2xl">
                {t("visionTitle")}
              </p>
            </div>
            <a
              href="#partnership-opportunities"
              className="inline-block shrink-0 bg-gold text-navy-dark font-semibold px-7 py-3.5 rounded-sm text-sm tracking-wide hover:bg-gold-light transition-colors text-center"
            >
              {t("visionCta")}
            </a>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}

/* ─── Partnership Opportunities ───────────────────────────────────────── */
async function Opportunities() {
  const t = await getTranslations("partner.opportunities");
  const tiers = t.raw("tiers") as Tier[];

  return (
    <section id="partnership-opportunities" className="bg-white py-24 px-6 sm:px-12 lg:px-24 scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <AnimateIn>
          <p className="text-gold-dark text-[10px] font-semibold tracking-[0.25em] uppercase mb-5">
            {t("eyebrow")}
          </p>
        </AnimateIn>
        <AnimateIn delay={0.08}>
          <h2 className="font-serif text-4xl lg:text-5xl font-semibold text-navy leading-tight mb-6 max-w-3xl">
            {t("title")}
          </h2>
        </AnimateIn>
        <AnimateIn delay={0.14}>
          <p className="text-navy/60 text-lg leading-relaxed max-w-2xl mb-14">{t("body")}</p>
        </AnimateIn>

        <AnimateIn delay={0.18}>
          <div className="bg-navy-dark rounded-sm p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10 justify-between mb-6">
            <div>
              <p className="text-gold text-[10px] font-semibold tracking-[0.2em] uppercase mb-3">
                {t("topEyebrow")}
              </p>
              <p className="font-serif text-3xl font-semibold text-white mb-1.5">{t("topTitle")}</p>
              <p className="text-gold text-sm font-semibold mb-4">{t("topSubtitle")}</p>
              <p className="text-white/65 text-base leading-relaxed max-w-xl">{t("topBody")}</p>
            </div>
            <Link
              href={CONTACT_FALLBACK}
              className="inline-block shrink-0 bg-gold text-navy-dark font-semibold px-7 py-3.5 rounded-sm text-sm tracking-wide hover:bg-gold-light transition-colors text-center"
            >
              {t("topCta")}
            </Link>
          </div>
        </AnimateIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {tiers.map((tier, i) => (
            <AnimateIn key={tier.title} delay={i * 0.08}>
              <div className="bg-white border border-cream-dark rounded-sm p-6 h-full">
                <p className="font-serif text-xl font-semibold text-navy mb-1">{tier.title}</p>
                <p className="text-gold-dark text-sm font-semibold mb-3">{tier.subtitle}</p>
                <p className="text-navy/60 text-sm leading-relaxed">{tier.body}</p>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Brochure ────────────────────────────────────────────────────────── */
async function Brochure() {
  const t = await getTranslations("partner.brochure");

  return (
    <section className="bg-cream py-20 px-6 sm:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto bg-[#F7EBDF] rounded-sm p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-10 items-center">
        <AnimateIn direction="right">
          <div>
            <span className="inline-block bg-gold-dark text-white text-[10px] font-bold tracking-[0.1em] uppercase px-3 py-1.5 rounded-sm mb-3">
              {t("tag")}
            </span>
            <div className="relative w-full aspect-[3/4] rounded-sm overflow-hidden bg-gold-light/40 flex items-center justify-center">
              <p className="text-gold-dark text-sm px-6 text-center">{t("imageCaption")}</p>
            </div>
          </div>
        </AnimateIn>

        <div>
          <AnimateIn delay={0.06}>
            <p className="text-gold-dark text-[10px] font-semibold tracking-[0.25em] uppercase mb-4">
              {t("eyebrow")}
            </p>
          </AnimateIn>
          <AnimateIn delay={0.1}>
            <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-navy leading-tight mb-5">
              {t("title")}
            </h2>
          </AnimateIn>
          <AnimateIn delay={0.14}>
            <p className="text-navy/65 text-lg leading-relaxed mb-8">{t("body")}</p>
          </AnimateIn>
          <AnimateIn delay={0.18}>
            <div className="flex flex-wrap gap-4">
              {/* No real brochure PDF exists yet — points to Contact until Alba delivers it. */}
              <Link
                href={CONTACT_FALLBACK}
                className="inline-block bg-navy text-white font-semibold px-7 py-3.5 rounded-sm text-sm tracking-wide hover:bg-navy-light transition-colors"
              >
                {t("ctaPrimary")}
              </Link>
              <Link
                href={CONTACT_FALLBACK}
                className="inline-block border border-navy/20 text-navy font-semibold px-7 py-3.5 rounded-sm text-sm tracking-wide hover:border-navy/50 transition-colors"
              >
                {t("ctaSecondary")}
              </Link>
            </div>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}

/* ─── Why Partner With Us ─────────────────────────────────────────────── */
async function WhyPartner() {
  const t = await getTranslations("partner.whyPartner");
  const columns = t.raw("columns") as Column[];

  return (
    <section className="bg-[#f4f4f4] py-24 px-6 sm:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto">
        <AnimateIn>
          <p className="text-gold-dark text-[10px] font-semibold tracking-[0.25em] uppercase mb-5">
            {t("eyebrow")}
          </p>
        </AnimateIn>
        <AnimateIn delay={0.08}>
          <h2 className="font-serif text-4xl lg:text-5xl font-semibold text-navy leading-tight mb-14">
            {t("title")}
          </h2>
        </AnimateIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {columns.map((col, i) => (
            <AnimateIn key={col.title} delay={i * 0.06}>
              <div className="border-t-2 border-navy pt-4">
                <p className="font-semibold text-navy mb-2">{col.title}</p>
                <p className="text-navy/60 text-sm leading-relaxed">{col.body}</p>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Individual Giving ───────────────────────────────────────────────── */
async function Giving() {
  const t = await getTranslations("partner.giving");
  const cards = t.raw("cards") as GivingCard[];
  const amounts = t.raw("formAmounts") as string[];

  return (
    <section className="bg-white py-24 px-6 sm:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-16 items-start">
        <div>
          <AnimateIn>
            <p className="text-gold-dark text-[10px] font-semibold tracking-[0.25em] uppercase mb-5">
              {t("eyebrow")}
            </p>
          </AnimateIn>
          <AnimateIn delay={0.08}>
            <h2 className="font-serif text-4xl lg:text-5xl font-semibold text-navy leading-tight mb-6">
              {t("title")}
            </h2>
          </AnimateIn>
          <AnimateIn delay={0.14}>
            <p className="text-navy/65 text-lg leading-relaxed mb-10">{t("body")}</p>
          </AnimateIn>

          <div className="space-y-5">
            {cards.map((card, i) => (
              <AnimateIn key={card.title} delay={0.18 + i * 0.06}>
                <div className="border border-cream-dark rounded-sm p-6">
                  <p className="font-serif text-xl font-semibold text-navy mb-2">{card.title}</p>
                  <p className="text-navy/60 text-sm leading-relaxed">{card.body}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>

        {/* Static preview only — intentionally not wired to a live payment
            flow here; see CONTACT_FALLBACK/DONATE_URL note above. */}
        <AnimateIn delay={0.15} direction="left">
          <div className="bg-navy-dark rounded-sm p-7 sm:p-8 lg:sticky lg:top-28">
            <p className="font-serif text-2xl font-semibold text-white mb-1">{t("formTitle")}</p>
            <p className="text-white/50 text-sm mb-6">{t("formSubtitle")}</p>

            <div className="grid grid-cols-2 bg-navy-light/60 rounded-full p-1 mb-6">
              <span className="bg-white text-navy-dark text-sm font-semibold rounded-full py-2.5 text-center">
                {t("formToggleMonthly")}
              </span>
              <span className="text-white/70 text-sm font-semibold rounded-full py-2.5 text-center">
                {t("formToggleOneTime")}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-5">
              {amounts.map((amount, i) => (
                <span
                  key={amount}
                  className={`text-center rounded-sm py-3 text-sm font-semibold border ${
                    i === 2
                      ? "border-gold text-white bg-navy-light/60"
                      : "border-white/15 text-white/80"
                  }`}
                >
                  {amount}
                </span>
              ))}
            </div>

            <label className="flex items-center gap-2.5 text-white/60 text-sm mb-6">
              <span className="w-4 h-4 rounded-sm border border-white/25 inline-block shrink-0" />
              {t("formHonor")}
            </label>

            <Link
              href={DONATE_URL}
              className="block text-center bg-gold text-navy-dark font-semibold px-6 py-3.5 rounded-sm text-sm tracking-wide hover:bg-gold-light transition-colors mb-4"
            >
              {t("formCta")}
            </Link>

            <p className="text-white/35 text-xs leading-relaxed">{t("formNote")}</p>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}

/* ─── FAQ ─────────────────────────────────────────────────────────────── */
async function Faq() {
  const t = await getTranslations("partner.faq");
  const items = t.raw("items") as FaqItem[];

  return (
    <section className="bg-cream py-24 px-6 sm:px-12 lg:px-24">
      <div className="max-w-3xl mx-auto">
        <AnimateIn>
          <p className="text-gold-dark text-[10px] font-semibold tracking-[0.25em] uppercase mb-5">
            {t("eyebrow")}
          </p>
        </AnimateIn>
        <AnimateIn delay={0.08}>
          <h2 className="font-serif text-4xl lg:text-5xl font-semibold text-navy leading-tight mb-12">
            {t("title")}
          </h2>
        </AnimateIn>

        <AnimateIn delay={0.14}>
          <FaqAccordion items={items} />
        </AnimateIn>
      </div>
    </section>
  );
}

/* ─── Final CTA ───────────────────────────────────────────────────────── */
async function FinalCta() {
  const t = await getTranslations("partner.finalCta");

  return (
    <section className="bg-[#F7EBDF] py-28 px-6 sm:px-12 lg:px-24">
      <div className="max-w-2xl mx-auto text-center">
        <AnimateIn>
          <h2 className="font-serif text-4xl lg:text-5xl font-semibold text-navy leading-tight mb-6">
            {t("title")}
          </h2>
        </AnimateIn>
        <AnimateIn delay={0.08}>
          <p className="text-navy/60 text-lg leading-relaxed mb-10">{t("body")}</p>
        </AnimateIn>
        <AnimateIn delay={0.14}>
          <div className="flex flex-wrap items-center justify-center gap-4 mb-6">
            <Link
              href={CONTACT_FALLBACK}
              className="inline-block bg-navy text-white font-semibold px-8 py-4 rounded-sm text-sm tracking-wide hover:bg-navy-light transition-colors"
            >
              {t("ctaPrimary")}
            </Link>
            <Link
              href={DONATE_URL}
              className="inline-block bg-gold-dark text-white font-semibold px-8 py-4 rounded-sm text-sm tracking-wide hover:bg-gold-dark/90 transition-colors"
            >
              {t("ctaSecondary")}
            </Link>
          </div>
        </AnimateIn>
        <AnimateIn delay={0.2}>
          <a href={`mailto:${t("email")}`} className="text-navy/60 underline hover:text-navy transition-colors">
            {t("email")}
          </a>
        </AnimateIn>
      </div>
    </section>
  );
}

export default function PartnerWithUsPage() {
  return (
    <>
      <Hero />
      <Need />
      <WhyExist />
      <WhatWeDo />
      <Impact />
      <Opportunities />
      <Brochure />
      <WhyPartner />
      <Giving />
      <Faq />
      <FinalCta />
    </>
  );
}
