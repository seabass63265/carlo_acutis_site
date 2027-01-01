import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import AnimateIn from "@/components/shared/AnimateIn";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("programs.meta");
  return {
    title: t("title"),
    description: t("description"),
  };
}

/* Shared application link, reused from the Youth Council page. */
const APPLICATION_URL = "https://form.jotform.com/262287157535060";

/* Placeholders below (CONTACT_FALLBACK links and the safety-policy link)
   point at /contact until the real request-form / brochure / policy
   document exist — see Alba's Dec 14 email. Swap these out once those
   are ready. */
const CONTACT_FALLBACK = "/contact";

type Stat = { value: string; label: string; source: string };
type DoItem = string;
type HowItem = { title: string; body: string };
type GlanceRow = { program: string; does: string; serves: string; measure: string };
type SafetyItem = { title: string; body: string };
type Circle = { label: string; sub: string };
type Feature = { title: string; body: string };
type CtaCard = { eyebrow: string; title: string; button: string };

/* ─── Hero ───────────────────────────────────────────────────────────── */
async function Hero() {
  const t = await getTranslations("programs.hero");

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
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl tracking-tight text-white leading-[0.95] mb-8">
              {t("title1")}
              <br />
              {t("title2")}
            </h1>
          </AnimateIn>
          <AnimateIn delay={0.15}>
            <p className="text-white/65 text-lg lg:text-xl leading-relaxed mb-10">
              {t("body")}
            </p>
          </AnimateIn>
          <AnimateIn delay={0.22}>
            <div className="flex flex-wrap gap-4 mb-8">
              <a
                href="#originals-academy"
                className="inline-block bg-gold text-navy-dark font-semibold px-8 py-4 rounded-sm text-sm tracking-wide hover:bg-gold-light transition-colors"
              >
                {t("ctaPrimary")}
              </a>
              <Link
                href={CONTACT_FALLBACK}
                className="inline-block border border-white/25 text-white font-semibold px-8 py-4 rounded-sm text-sm tracking-wide hover:border-white/50 transition-colors"
              >
                {t("ctaSecondary")}
              </Link>
            </div>
          </AnimateIn>
          <AnimateIn delay={0.28}>
            <p className="text-white/40 text-[11px] font-semibold tracking-[0.2em] uppercase">
              {t("tagline")}
            </p>
          </AnimateIn>
        </div>

        <AnimateIn delay={0.15} direction="left">
          <div>
            <div className="relative w-full aspect-[4/3] rounded-sm overflow-hidden bg-navy-light">
              <Image
                src="/carlo/laptop.jpg"
                alt={t("imageCaption")}
                fill
                className="object-cover"
              />
            </div>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}

/* ─── The Need ───────────────────────────────────────────────────────── */
async function Need() {
  const t = await getTranslations("programs.need");
  const stats = t.raw("stats") as Stat[];

  return (
    <section className="bg-cream py-24 px-6 sm:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto">
        <AnimateIn>
          <p className="text-gold-dark text-[10px] font-semibold tracking-[0.25em] uppercase mb-5">
            {t("eyebrow")}
          </p>
        </AnimateIn>
        <AnimateIn delay={0.08}>
          <h2 className="font-serif text-4xl lg:text-5xl font-semibold text-navy leading-tight mb-8 max-w-3xl">
            {t("title")}
          </h2>
        </AnimateIn>
        <AnimateIn delay={0.14}>
          <p className="text-navy/65 text-lg leading-relaxed max-w-3xl mb-14">
            {t("body")}
          </p>
        </AnimateIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14">
          {stats.map((stat, i) => (
            <AnimateIn key={stat.value} delay={i * 0.08}>
              <div className="bg-white rounded-sm p-7 h-full">
                <p className="font-serif text-4xl font-bold text-gold-dark mb-3">{stat.value}</p>
                <p className="text-navy/70 text-base leading-relaxed mb-4">{stat.label}</p>
                <p className="text-navy/40 text-xs">{stat.source}</p>
              </div>
            </AnimateIn>
          ))}
        </div>

        <AnimateIn delay={0.2}>
          <p className="text-navy text-xl lg:text-2xl font-serif font-semibold leading-snug max-w-3xl">
            {t("closing")}
          </p>
        </AnimateIn>
      </div>
    </section>
  );
}

/* ─── How We Work ────────────────────────────────────────────────────── */
async function HowWeWork() {
  const t = await getTranslations("programs.howWeWork");
  const circles = t.raw("circles") as Circle[];
  const features = t.raw("features") as Feature[];
  const circleColors = ["bg-blue-50 text-blue-700", "bg-gold-light/40 text-gold-dark", "bg-emerald-50 text-emerald-700"];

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
          <p className="text-navy/60 text-lg leading-relaxed max-w-2xl mb-16">
            {t("body")}
          </p>
        </AnimateIn>

        <div className="flex flex-wrap items-center justify-center gap-4 mb-20">
          {circles.map((circle, i) => (
            <div key={circle.label} className="flex items-center gap-4">
              <AnimateIn delay={i * 0.1}>
                <div
                  className={`w-36 h-36 sm:w-44 sm:h-44 rounded-full flex flex-col items-center justify-center text-center px-4 ${circleColors[i]}`}
                >
                  <p className="font-serif text-2xl sm:text-3xl font-bold">{circle.label}</p>
                  <p className="text-xs sm:text-sm mt-1 leading-snug">{circle.sub}</p>
                </div>
              </AnimateIn>
              {i < circles.length - 1 && <span className="text-navy/30 text-2xl hidden sm:inline">+</span>}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, i) => (
            <AnimateIn key={feature.title} delay={i * 0.06}>
              <div className="border-t-2 border-navy pt-4">
                <p className="font-semibold text-navy mb-2">{feature.title}</p>
                <p className="text-navy/60 text-sm leading-relaxed">{feature.body}</p>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Shared program detail layout ───────────────────────────────────── */
function ProgramDetail({
  id,
  reverse,
  label,
  labelColor,
  title,
  subtitle,
  subtitleColor,
  body,
  listTitle,
  list,
  numbered,
  who,
  whoTitle,
  where,
  whereTitle,
  measure,
  measureTitle,
  ctaPrimary,
  ctaPrimaryHref,
  ctaPrimaryColor,
  ctaSecondary,
  ctaSecondaryHref,
  ctaSecondaryColor,
  imageCaption,
  imageBg,
  imageSrc,
}: {
  id: string;
  reverse?: boolean;
  label: string;
  labelColor: string;
  title: string;
  subtitle: string;
  subtitleColor: string;
  body: React.ReactNode;
  listTitle: string;
  list: React.ReactNode;
  numbered?: boolean;
  who: string;
  whoTitle: string;
  where: string;
  whereTitle: string;
  measure: string;
  measureTitle: string;
  ctaPrimary: string;
  ctaPrimaryHref: string;
  ctaPrimaryColor: string;
  ctaSecondary: string;
  ctaSecondaryHref: string;
  ctaSecondaryColor: string;
  imageCaption: string;
  imageBg: string;
  imageSrc?: string;
}) {
  return (
    <section id={id} className="bg-cream py-20 px-6 sm:px-12 lg:px-24 scroll-mt-20">
      <div className={`max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start ${reverse ? "lg:[&>*:first-child]:order-2" : ""}`}>
        <AnimateIn direction={reverse ? "left" : "right"}>
          <div>
            {imageSrc ? (
              <div className="relative w-full aspect-[4/3] rounded-sm overflow-hidden">
                <Image src={imageSrc} alt={imageCaption} fill className="object-cover" />
              </div>
            ) : (
              <>
                <span className="inline-block bg-navy/5 text-navy/50 text-[10px] font-bold tracking-[0.08em] uppercase px-2.5 py-1 rounded-sm mb-3">
                  PHOTO
                </span>
                <div className={`relative w-full aspect-[4/3] rounded-sm overflow-hidden flex items-center justify-center ${imageBg}`}>
                  <p className="text-sm px-8 text-center opacity-70">{imageCaption}</p>
                </div>
              </>
            )}
          </div>
        </AnimateIn>

        <div>
          <AnimateIn>
            <p className={`text-[10px] font-semibold tracking-[0.25em] uppercase mb-5 ${labelColor}`}>
              {label}
            </p>
          </AnimateIn>
          <AnimateIn delay={0.06}>
            <h2 className="font-serif text-4xl lg:text-5xl font-semibold text-navy leading-tight mb-4">
              {title}
            </h2>
          </AnimateIn>
          <AnimateIn delay={0.1}>
            <p className={`text-xl lg:text-2xl font-semibold leading-snug mb-6 ${subtitleColor}`}>
              {subtitle}
            </p>
          </AnimateIn>
          <AnimateIn delay={0.14}>
            <div className="text-navy/65 text-base leading-relaxed mb-8 space-y-4">{body}</div>
          </AnimateIn>

          <AnimateIn delay={0.18}>
            <p className="font-semibold text-navy mb-3">{listTitle}</p>
            {numbered ? (
              <ol className="space-y-3 mb-8 list-decimal list-inside text-navy/65 text-base leading-relaxed">
                {list}
              </ol>
            ) : (
              <ul className="space-y-3 mb-8 list-disc list-inside text-navy/65 text-base leading-relaxed">
                {list}
              </ul>
            )}
          </AnimateIn>

          <AnimateIn delay={0.22}>
            <div className="bg-white rounded-sm p-6 grid grid-cols-1 sm:grid-cols-2 gap-6 mb-9">
              <div>
                <p className="font-semibold text-navy text-sm mb-1.5">{whoTitle}</p>
                <p className="text-navy/60 text-sm leading-relaxed">{who}</p>
              </div>
              <div>
                <p className="font-semibold text-navy text-sm mb-1.5">{whereTitle}</p>
                <p className="text-navy/60 text-sm leading-relaxed">{where}</p>
              </div>
              <div className="sm:col-span-2">
                <p className="font-semibold text-navy text-sm mb-1.5">{measureTitle}</p>
                <p className="text-navy/60 text-sm leading-relaxed">{measure}</p>
              </div>
            </div>
          </AnimateIn>

          <AnimateIn delay={0.26}>
            <div className="flex flex-wrap gap-4">
              <Link
                href={ctaPrimaryHref}
                className={`inline-block font-semibold px-7 py-3.5 rounded-sm text-sm tracking-wide transition-colors ${ctaPrimaryColor}`}
              >
                {ctaPrimary}
              </Link>
              <Link
                href={ctaSecondaryHref}
                className={`inline-block border font-semibold px-7 py-3.5 rounded-sm text-sm tracking-wide transition-colors ${ctaSecondaryColor}`}
              >
                {ctaSecondary}
              </Link>
            </div>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}

/* ─── Academy ─────────────────────────────────────────────────────────── */
async function Academy() {
  const t = await getTranslations("programs.academy");
  const doItems = t.raw("doItems") as DoItem[];

  return (
    <ProgramDetail
      id="originals-academy"
      label={t("label")}
      labelColor="text-blue-700"
      title={t("title")}
      subtitle={t("subtitle")}
      subtitleColor="text-blue-700"
      body={<p>{t("body")}</p>}
      listTitle={t("doTitle")}
      list={doItems.map((item) => <li key={item}>{item}</li>)}
      whoTitle={t("whoTitle")}
      who={t("who")}
      whereTitle={t("whereTitle")}
      where={t("where")}
      measureTitle={t("measureTitle")}
      measure={t("measure")}
      ctaPrimary={t("ctaPrimary")}
      ctaPrimaryHref={CONTACT_FALLBACK}
      ctaPrimaryColor="bg-blue-700 text-white hover:bg-blue-800"
      ctaSecondary={t("ctaSecondary")}
      ctaSecondaryHref={CONTACT_FALLBACK}
      ctaSecondaryColor="border-blue-700/40 text-blue-700 hover:border-blue-700"
      imageCaption={t("imageCaption")}
      imageBg="bg-blue-50 text-blue-900"
      imageSrc="/carlo/workshop.jpg"
    />
  );
}

/* ─── Leadership ──────────────────────────────────────────────────────── */
async function Leadership() {
  const t = await getTranslations("programs.leadership");
  const howItems = t.raw("howItems") as HowItem[];

  return (
    <ProgramDetail
      id="originals-leadership"
      reverse
      label={t("label")}
      labelColor="text-gold-dark"
      title={t("title")}
      subtitle={t("subtitle")}
      subtitleColor="text-gold-dark"
      body={
        <>
          <p>{t("body1")}</p>
          <p>{t("body2")}</p>
        </>
      }
      listTitle={t("howTitle")}
      list={howItems.map((item) => (
        <li key={item.title}>
          <span className="font-semibold text-navy">{item.title}</span> {item.body}
        </li>
      ))}
      numbered
      whoTitle={t("whoTitle")}
      who={t("who")}
      whereTitle={t("whereTitle")}
      where={t("where")}
      measureTitle={t("measureTitle")}
      measure={t("measure")}
      ctaPrimary={t("ctaPrimary")}
      ctaPrimaryHref={APPLICATION_URL}
      ctaPrimaryColor="bg-gold-dark text-white hover:bg-gold-dark/90"
      ctaSecondary={t("ctaSecondary")}
      ctaSecondaryHref={CONTACT_FALLBACK}
      ctaSecondaryColor="border-gold-dark/40 text-gold-dark hover:border-gold-dark"
      imageCaption={t("imageCaption")}
      imageBg="bg-gold-light/30 text-gold-dark"
    />
  );
}

/* ─── Hearthlight ─────────────────────────────────────────────────────── */
async function Hearthlight() {
  const t = await getTranslations("programs.hearthlight");
  const offersItems = t.raw("offersItems") as string[];

  return (
    <ProgramDetail
      id="hearthlight-network"
      label={t("label")}
      labelColor="text-emerald-700"
      title={t("title")}
      subtitle={t("subtitle")}
      subtitleColor="text-navy/50"
      body={
        <>
          <p className="text-emerald-700 text-xl font-semibold leading-snug">{t("lead")}</p>
          <p>{t("body")}</p>
        </>
      }
      listTitle={t("offersTitle")}
      list={offersItems.map((item) => <li key={item}>{item}</li>)}
      whoTitle={t("whoTitle")}
      who={t("who")}
      whereTitle={t("whereTitle")}
      where={t("where")}
      measureTitle={t("measureTitle")}
      measure={t("measure")}
      ctaPrimary={t("ctaPrimary")}
      ctaPrimaryHref={CONTACT_FALLBACK}
      ctaPrimaryColor="bg-emerald-700 text-white hover:bg-emerald-800"
      ctaSecondary={t("ctaSecondary")}
      ctaSecondaryHref={CONTACT_FALLBACK}
      ctaSecondaryColor="border-emerald-700/40 text-emerald-700 hover:border-emerald-700"
      imageCaption={t("imageCaption")}
      imageBg="bg-emerald-50 text-emerald-900"
    />
  );
}

/* ─── At a Glance ─────────────────────────────────────────────────────── */
async function Glance() {
  const t = await getTranslations("programs.glance");
  const headers = t.raw("headers") as string[];
  const rows = t.raw("rows") as GlanceRow[];

  return (
    <section className="bg-white py-24 px-6 sm:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto">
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
          <div className="overflow-x-auto rounded-sm border border-cream-dark">
            <table className="w-full text-left border-collapse min-w-[720px]">
              <thead>
                <tr className="bg-navy text-white">
                  {headers.map((h) => (
                    <th key={h} className="px-5 py-4 text-xs font-semibold tracking-wide uppercase">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr key={row.program} className={i % 2 === 1 ? "bg-cream/60" : "bg-white"}>
                    <td className="px-5 py-5 align-top font-semibold text-navy text-sm border-t border-cream-dark">
                      {row.program}
                    </td>
                    <td className="px-5 py-5 align-top text-navy/65 text-sm leading-relaxed border-t border-cream-dark">
                      {row.does}
                    </td>
                    <td className="px-5 py-5 align-top text-navy/65 text-sm leading-relaxed border-t border-cream-dark">
                      {row.serves}
                    </td>
                    <td className="px-5 py-5 align-top text-navy/65 text-sm leading-relaxed border-t border-cream-dark">
                      {row.measure}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}

/* ─── Safe by Design ──────────────────────────────────────────────────── */
async function Safety() {
  const t = await getTranslations("programs.safety");
  const items = t.raw("items") as SafetyItem[];

  return (
    <section className="bg-navy-dark py-24 px-6 sm:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        <div>
          <AnimateIn>
            <p className="text-gold text-[10px] font-semibold tracking-[0.25em] uppercase mb-5">
              {t("eyebrow")}
            </p>
          </AnimateIn>
          <AnimateIn delay={0.08}>
            <h2 className="font-serif text-4xl lg:text-5xl font-semibold text-white leading-tight mb-6">
              {t("title")}
            </h2>
          </AnimateIn>
          <AnimateIn delay={0.14}>
            <p className="text-white/60 text-lg leading-relaxed mb-8">{t("body")}</p>
          </AnimateIn>
          <AnimateIn delay={0.2}>
            {/* Links to /contact until the actual youth safety policy document exists. */}
            <Link href={CONTACT_FALLBACK} className="text-gold font-semibold hover:text-gold-light transition-colors">
              {t("link")}
            </Link>
          </AnimateIn>
        </div>

        <div className="space-y-7">
          {items.map((item, i) => (
            <AnimateIn key={item.title} delay={i * 0.06}>
              <div>
                <p className="text-white font-semibold mb-1.5">{item.title}</p>
                <p className="text-white/55 text-sm leading-relaxed">{item.body}</p>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Why Carlo ───────────────────────────────────────────────────────── */
async function WhyCarlo() {
  const t = await getTranslations("programs.whyCarlo");

  return (
    <section className="bg-white py-24 px-6 sm:px-12 lg:px-24">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-12 items-center">
        <AnimateIn direction="right">
          <div>
            <div className="relative w-full aspect-[3/4] rounded-sm overflow-hidden bg-cream-dark">
              <Image
                src="/carlo/carloportrait1.jpeg"
                alt={t("imageCaption")}
                fill
                className="object-cover"
              />
            </div>
          </div>
        </AnimateIn>

        <div>
          <AnimateIn>
            <p className="text-gold-dark text-[10px] font-semibold tracking-[0.25em] uppercase mb-5">
              {t("eyebrow")}
            </p>
          </AnimateIn>
          <AnimateIn delay={0.06}>
            <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-navy leading-tight mb-5">
              {t("title")}
            </h2>
          </AnimateIn>
          <AnimateIn delay={0.12}>
            <p className="text-navy/65 text-lg leading-relaxed mb-6">{t("body")}</p>
          </AnimateIn>
          <AnimateIn delay={0.18}>
            <Link href="/carlo" className="text-gold-dark font-semibold hover:text-gold transition-colors">
              {t("link")}
            </Link>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}

/* ─── Final CTA ───────────────────────────────────────────────────────── */
async function FinalCta() {
  const t = await getTranslations("programs.cta");
  const cards = t.raw("cards") as CtaCard[];
  const hrefs = [APPLICATION_URL, CONTACT_FALLBACK, CONTACT_FALLBACK];
  const buttonColors = [
    "bg-navy text-white hover:bg-navy-light",
    "bg-navy text-white hover:bg-navy-light",
    "bg-gold-dark text-white hover:bg-gold-dark/90",
  ];

  return (
    <section className="bg-cream-dark py-24 px-6 sm:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto">
        <AnimateIn>
          <h2 className="font-serif text-4xl lg:text-5xl font-semibold text-navy text-center mb-16">
            {t("title")}
          </h2>
        </AnimateIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, i) => (
            <AnimateIn key={card.eyebrow} delay={i * 0.08}>
              <div className="bg-white rounded-sm p-8 h-full flex flex-col">
                <p className="text-navy/40 text-[10px] font-semibold tracking-[0.2em] uppercase mb-4">
                  {card.eyebrow}
                </p>
                <p className="font-serif text-xl font-semibold text-navy leading-snug mb-8 grow">
                  {card.title}
                </p>
                <Link
                  href={hrefs[i]}
                  className={`inline-block text-center font-semibold px-6 py-3 rounded-sm text-sm tracking-wide transition-colors ${buttonColors[i]}`}
                >
                  {card.button}
                </Link>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ProgramsPage() {
  return (
    <>
      <Hero />
      <Need />
      <HowWeWork />
      <Academy />
      <Leadership />
      <Hearthlight />
      <Glance />
      <Safety />
      <WhyCarlo />
      <FinalCta />
    </>
  );
}
