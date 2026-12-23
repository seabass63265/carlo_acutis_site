import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { FiZap, FiMessageCircle, FiVideo, FiUsers } from "react-icons/fi";
import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa";
import AnimateIn from "@/components/shared/AnimateIn";
import FaqAccordion, { type FaqItem } from "@/components/shared/FaqAccordion";
import CollectiveApplyForms from "@/components/youth/CollectiveApplyForms";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("youth.meta");
  return {
    title: t("title"),
    description: t("description"),
  };
}

const CONTACT_FALLBACK = "/contact";
/* Real Facebook URL (reused from ContactHero.tsx). No confirmed Instagram/TikTok
   URLs exist yet — those two stay "#" until Alba/Josefina supply them. */
const FACEBOOK_URL = "https://www.facebook.com/friendsofstcarlo";

type Stat = { value: string; label: string; color: string };
type Lead = { tag: string; photoCaption: string; name: string; bio: string; role: string; color: string };
type DoItem = { title: string; body: string; color: string; icon: string };
type ForYouItem = { title: string; body: string; color: string };
type GalleryItem = { tag: string; color: string };
type HowStep = { title: string; body: string };

const PASTEL: Record<string, string> = {
  blue: "bg-blue-50 text-blue-700",
  orange: "bg-orange-50 text-gold-dark",
  green: "bg-emerald-50 text-emerald-700",
  yellow: "bg-amber-50 text-amber-700",
  gold: "bg-gold-light/30 text-gold-dark",
};
const TEXT_COLOR: Record<string, string> = {
  blue: "text-blue-700",
  orange: "text-gold-dark",
  green: "text-emerald-700",
  yellow: "text-amber-500",
  gold: "text-gold",
};
const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  bolt: FiZap,
  chat: FiMessageCircle,
  video: FiVideo,
  people: FiUsers,
};

/* ─── Hero ───────────────────────────────────────────────────────────── */
async function Hero() {
  const t = await getTranslations("youth.hero");
  const badges = t.raw("badges") as string[];
  const badgeColors = ["bg-gold text-navy-dark", "bg-amber-200 text-navy-dark", "bg-emerald-100 text-emerald-800"];
  const badgePos = [
    "top-6 left-6 sm:-left-10",
    "top-1/2 -translate-y-1/2 -right-6 sm:-right-10",
    "bottom-6 left-6",
  ];

  return (
    <section className="bg-navy-dark pt-32 md:pt-44 pb-20 px-6 sm:px-12 lg:px-24 overflow-visible">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-16 items-center">
        <div>
          <AnimateIn>
            <p className="text-gold text-[10px] font-semibold tracking-[0.25em] uppercase mb-6">
              {t("eyebrow")}
            </p>
          </AnimateIn>
          <AnimateIn delay={0.08}>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl tracking-tight text-white leading-[0.98] mb-8">
              {t("title1")}
              <br />
              {t("title2")}
              <br />
              {t("title3")}
              <br />
              <span className="text-gold">{t("title4")}</span>
            </h1>
          </AnimateIn>
          <AnimateIn delay={0.15}>
            <p className="text-white/65 text-lg lg:text-xl leading-relaxed mb-10">
              {t("body")}
            </p>
          </AnimateIn>
          <AnimateIn delay={0.22}>
            <div className="flex flex-wrap gap-4">
              <a
                href="#how-to-join"
                className="inline-block bg-gold text-navy-dark font-semibold px-8 py-4 rounded-sm text-sm tracking-wide hover:bg-gold-light transition-colors"
              >
                {t("ctaPrimary")}
              </a>
              <a
                href="#what-we-actually-do"
                className="inline-block border border-white/25 text-white font-semibold px-8 py-4 rounded-sm text-sm tracking-wide hover:border-white/50 transition-colors"
              >
                {t("ctaSecondary")}
              </a>
            </div>
          </AnimateIn>
        </div>

        <AnimateIn delay={0.15} direction="left">
          <div className="relative">
            <span className="inline-block bg-gold-dark text-white text-[10px] font-bold tracking-[0.1em] uppercase px-3 py-1.5 rounded-sm mb-3">
              {t("imageTag")}
            </span>
            <div className="relative w-full aspect-[4/5] sm:aspect-[4/4] rounded-2xl overflow-hidden bg-navy-light flex items-center justify-center">
              <p className="text-white/40 text-sm px-8 text-center">{t("imageCaption")}</p>
            </div>
            {badges.map((badge, i) => (
              <span
                key={badge}
                className={`hidden sm:inline-block absolute ${badgePos[i]} font-serif font-bold text-lg px-5 py-2.5 rounded-full shadow-lg -rotate-3 ${badgeColors[i]}`}
              >
                {badge}
              </span>
            ))}
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}

/* ─── Marquee ─────────────────────────────────────────────────────────── */
async function Marquee() {
  const t = await getTranslations("youth.marquee");
  const items = t.raw("items") as string[];
  const doubled = [...items, ...items];

  return (
    <div className="bg-gold py-6 overflow-hidden">
      <div className="flex whitespace-nowrap animate-marquee">
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center gap-8 mx-4">
            <span className="text-navy-dark text-lg font-serif font-bold tracking-wide uppercase">{item}</span>
            <span className="text-navy-dark/40">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ─── So, What Is It? ─────────────────────────────────────────────────── */
async function WhatIsIt() {
  const t = await getTranslations("youth.whatIsIt");
  const stats = t.raw("stats") as Stat[];

  return (
    <section className="bg-white py-24 px-6 sm:px-12 lg:px-24">
      <div className="max-w-5xl mx-auto">
        <AnimateIn>
          <p className="text-gold-dark text-[10px] font-semibold tracking-[0.25em] uppercase mb-5">
            {t("eyebrow")}
          </p>
        </AnimateIn>
        <AnimateIn delay={0.08}>
          <h2 className="font-serif text-4xl lg:text-5xl font-semibold text-navy leading-tight mb-8">
            {t("titlePlain")}
            <span className="bg-gold-light/70">{t("titleHighlight")}</span>
          </h2>
        </AnimateIn>
        <AnimateIn delay={0.14}>
          <p className="text-navy/65 text-lg leading-relaxed max-w-3xl mb-14">{t("body")}</p>
        </AnimateIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {stats.map((stat, i) => (
            <AnimateIn key={stat.value} delay={i * 0.06}>
              <div className={`rounded-xl p-6 h-full ${PASTEL[stat.color]}`}>
                <p className="font-serif text-3xl font-bold mb-3">{stat.value}</p>
                <p className="text-navy/70 text-sm leading-relaxed">{stat.label}</p>
              </div>
            </AnimateIn>
          ))}
        </div>

        <AnimateIn delay={0.24}>
          <div className="bg-navy-dark rounded-sm p-8 sm:p-10 flex flex-col sm:flex-row gap-6 justify-between sm:items-center">
            <p className="font-serif text-xl lg:text-2xl font-semibold text-white leading-snug max-w-2xl">
              {t("quoteMain")}
            </p>
            <p className="text-white/50 text-sm max-w-xs shrink-0">{t("quoteAside")}</p>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}

/* ─── Meet Our Leaders ────────────────────────────────────────────────── */
async function Leaders() {
  const t = await getTranslations("youth.leaders");
  const lead = t.raw("collectiveLead") as {
    tag: string; photoTag: string; photoCaption: string; name: string; meta: string; bio: string; role: string;
  };
  const others = t.raw("otherLeads") as Lead[];

  return (
    <section className="bg-[#f4f4f4] py-24 px-6 sm:px-12 lg:px-24">
      <div className="max-w-5xl mx-auto">
        <AnimateIn>
          <p className="text-gold-dark text-[10px] font-semibold tracking-[0.25em] uppercase mb-5">
            {t("eyebrow")}
          </p>
        </AnimateIn>
        <AnimateIn delay={0.08}>
          <h2 className="font-serif text-4xl lg:text-5xl font-semibold text-navy leading-tight mb-5">
            {t("title")}
          </h2>
        </AnimateIn>
        <AnimateIn delay={0.14}>
          <p className="text-navy/60 text-lg leading-relaxed mb-12">{t("body")}</p>
        </AnimateIn>

        <AnimateIn delay={0.18}>
          <div className="bg-white rounded-xl p-7 sm:p-8 grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-7 items-start mb-7">
            <div>
              <span className="inline-block bg-navy/5 text-navy/50 text-[10px] font-bold tracking-[0.08em] uppercase px-2.5 py-1 rounded-sm mb-3">
                {lead.photoTag}
              </span>
              <div className="relative w-44 h-44 sm:w-48 sm:h-56 rounded-xl overflow-hidden bg-gold-light/40 flex items-center justify-center">
                <p className="text-gold-dark text-xs px-4 text-center">{lead.photoCaption}</p>
              </div>
            </div>
            <div>
              <span className="inline-block bg-gold text-navy-dark text-[10px] font-bold tracking-[0.1em] uppercase px-3 py-1.5 rounded-full mb-3">
                {lead.tag}
              </span>
              <p className="font-serif text-2xl font-semibold text-navy mb-1">{lead.name}</p>
              <p className="text-navy/50 text-sm mb-4">{lead.meta}</p>
              <p className="text-navy/70 text-base leading-relaxed mb-5">{lead.bio}</p>
              <p className="text-navy/55 text-sm leading-relaxed">{lead.role}</p>
            </div>
          </div>
        </AnimateIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {others.map((person, i) => (
            <AnimateIn key={person.tag} delay={i * 0.06}>
              <div className="bg-white rounded-xl p-5 h-full">
                <div className={`relative w-full aspect-square rounded-lg overflow-hidden flex items-center justify-center mb-4 ${PASTEL[person.color]}`}>
                  <p className="text-xs px-4 text-center">{person.photoCaption}</p>
                </div>
                <p className={`text-[10px] font-bold tracking-[0.1em] uppercase mb-2 ${TEXT_COLOR[person.color]}`}>
                  {person.tag}
                </p>
                <p className="font-serif text-lg font-semibold text-navy mb-2">{person.name}</p>
                <p className="text-navy/60 text-sm leading-relaxed mb-3">{person.bio}</p>
                <p className="text-navy/45 text-xs leading-relaxed">{person.role}</p>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── What We Actually Do ─────────────────────────────────────────────── */
async function ActuallyDo() {
  const t = await getTranslations("youth.actuallyDo");
  const items = t.raw("items") as DoItem[];

  return (
    <section id="what-we-actually-do" className="bg-white py-24 px-6 sm:px-12 lg:px-24 scroll-mt-20">
      <div className="max-w-5xl mx-auto">
        <AnimateIn>
          <p className="text-gold-dark text-[10px] font-semibold tracking-[0.25em] uppercase mb-5">
            {t("eyebrow")}
          </p>
        </AnimateIn>
        <AnimateIn delay={0.08}>
          <h2 className="font-serif text-4xl lg:text-5xl font-semibold text-navy leading-tight mb-14">
            {t("titlePlain")}
            <span className="bg-gold-light/70">{t("titleHighlight")}</span>
          </h2>
        </AnimateIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
          {items.map((item, i) => {
            const Icon = ICONS[item.icon];
            return (
              <AnimateIn key={item.title} delay={i * 0.06}>
                <div className={`rounded-xl p-7 h-full ${PASTEL[item.color]}`}>
                  <Icon className="w-7 h-7 mb-5" />
                  <p className="font-serif text-xl font-semibold text-navy mb-3">{item.title}</p>
                  <p className="text-navy/65 text-sm leading-relaxed">{item.body}</p>
                </div>
              </AnimateIn>
            );
          })}
        </div>

        <AnimateIn delay={0.3}>
          <p className="font-semibold text-navy text-lg">{t("closing")}</p>
        </AnimateIn>
      </div>
    </section>
  );
}

/* ─── What's In It For You ────────────────────────────────────────────── */
async function InItForYou() {
  const t = await getTranslations("youth.inItForYou");
  const items = t.raw("items") as ForYouItem[];

  return (
    <section className="bg-navy-dark py-24 px-6 sm:px-12 lg:px-24">
      <div className="max-w-5xl mx-auto">
        <AnimateIn>
          <p className="text-gold text-[10px] font-semibold tracking-[0.25em] uppercase mb-5">
            {t("eyebrow")}
          </p>
        </AnimateIn>
        <AnimateIn delay={0.08}>
          <h2 className="font-serif text-4xl lg:text-5xl font-semibold text-white leading-tight mb-14">
            {t("title")}
          </h2>
        </AnimateIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item, i) => (
            <AnimateIn key={item.title} delay={i * 0.06}>
              <div className="border border-white/15 rounded-xl p-6 h-full">
                <p className={`font-semibold mb-2 ${TEXT_COLOR[item.color]}`}>{item.title}</p>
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
  const t = await getTranslations("youth.whyCarlo");

  return (
    <section className="bg-[#F7EBDF] py-24 px-6 sm:px-12 lg:px-24">
      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-10 items-center">
        <AnimateIn direction="right">
          <div>
            <span className="inline-block bg-gold-dark text-white text-[10px] font-bold tracking-[0.1em] uppercase px-3 py-1.5 rounded-sm mb-3">
              PORTRAIT OF CARLO
            </span>
            <div className="relative w-56 h-56 rounded-full overflow-hidden bg-gold-light/50 flex items-center justify-center">
              <p className="text-gold-dark text-sm">{t("imageCaption")}</p>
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

/* ─── Gallery ─────────────────────────────────────────────────────────── */
async function Gallery() {
  const t = await getTranslations("youth.gallery");
  const items = t.raw("items") as GalleryItem[];
  const email = t("email");

  const social = [
    { label: "Instagram", href: "#", Icon: FaInstagram },
    { label: "TikTok", href: "#", Icon: FaTiktok },
    { label: "Facebook", href: FACEBOOK_URL, Icon: FaFacebookF },
  ];

  return (
    <section className="bg-[#f4f4f4] py-24 px-6 sm:px-12 lg:px-24">
      <div className="max-w-5xl mx-auto">
        <AnimateIn>
          <p className="text-gold-dark text-[10px] font-semibold tracking-[0.25em] uppercase mb-5">
            {t("eyebrow")}
          </p>
        </AnimateIn>
        <AnimateIn delay={0.08}>
          <h2 className="font-serif text-4xl lg:text-5xl font-semibold text-navy leading-tight mb-10">
            {t("title")}
          </h2>
        </AnimateIn>

        <AnimateIn delay={0.14}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
            <div className={`sm:row-span-2 rounded-xl aspect-square sm:aspect-auto flex items-center justify-center ${PASTEL[items[0].color]}`}>
              <p className="text-sm px-6 text-center">{items[0].tag}</p>
            </div>
            {items.slice(1).map((item, i) => (
              <div key={i} className={`rounded-xl aspect-square flex items-center justify-center ${PASTEL[item.color]}`}>
                <p className="text-sm px-6 text-center">{item.tag}</p>
              </div>
            ))}
          </div>
        </AnimateIn>

        <AnimateIn delay={0.18}>
          <p className="text-navy/55 text-sm mb-3">
            {t("removalNote")}{" "}
            <a href={`mailto:${email}`} className="text-gold-dark underline hover:text-gold">
              {email}
            </a>
            .
          </p>
          {/* No confirmed Instagram/TikTok handle exists yet — points to Facebook for now. */}
          <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className="text-gold-dark font-semibold hover:text-gold transition-colors">
            {t("followLink")}
          </a>
          <div className="flex gap-3 mt-4">
            {social.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target={href !== "#" ? "_blank" : undefined}
                rel={href !== "#" ? "noopener noreferrer" : undefined}
                aria-label={label}
                className="w-10 h-10 bg-navy-dark text-white rounded-full flex items-center justify-center hover:bg-gold hover:text-navy-dark transition-colors"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}

/* ─── How To Join ─────────────────────────────────────────────────────── */
async function HowToJoin() {
  const t = await getTranslations("youth.join");
  const fitItems = t.raw("fitItems") as string[];
  const howSteps = t.raw("howSteps") as HowStep[];

  return (
    <section id="how-to-join" className="bg-gold py-24 px-6 sm:px-12 lg:px-24 scroll-mt-20">
      <div className="max-w-5xl mx-auto">
        <AnimateIn>
          <p className="text-navy-dark/60 text-[10px] font-semibold tracking-[0.25em] uppercase mb-5">
            {t("eyebrow")}
          </p>
        </AnimateIn>
        <AnimateIn delay={0.08}>
          <h2 className="font-serif text-4xl lg:text-5xl font-semibold text-navy-dark leading-tight mb-12">
            {t("title")}
            <br />
            <span className="bg-navy-dark text-gold px-2">{t("titleHighlight")}</span>
          </h2>
        </AnimateIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-14">
          <AnimateIn delay={0.14}>
            <div>
              <p className="font-serif text-xl font-semibold text-navy-dark mb-4">{t("fitTitle")}</p>
              <ul className="space-y-2.5 mb-5">
                {fitItems.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-navy-dark/80 text-sm leading-relaxed">
                    <span className="text-navy-dark shrink-0">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="text-navy-dark/65 text-sm leading-relaxed">{t("fitNote")}</p>
            </div>
          </AnimateIn>

          <AnimateIn delay={0.2}>
            <div>
              <p className="font-serif text-xl font-semibold text-navy-dark mb-4">{t("howTitle")}</p>
              <ol className="space-y-4">
                {howSteps.map((step, i) => (
                  <li key={step.title} className="flex items-start gap-3.5">
                    <span className="w-6 h-6 rounded-full bg-navy-dark text-gold text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <p className="text-navy-dark/80 text-sm leading-relaxed">
                      <span className="font-semibold text-navy-dark">{step.title}</span> {step.body}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </AnimateIn>
        </div>

        <AnimateIn delay={0.26}>
          <CollectiveApplyForms />
        </AnimateIn>
      </div>
    </section>
  );
}

/* ─── FAQ ─────────────────────────────────────────────────────────────── */
async function Faq() {
  const t = await getTranslations("youth.faq");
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
  const t = await getTranslations("youth.finalCta");
  const pageUrl = "https://www.friendsofstcarloacutis.com/en/youth-council";

  return (
    <section className="bg-navy-dark py-20 px-6 sm:px-12 lg:px-24">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-8">
          <div>
            <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-white leading-tight mb-3">
              {t("title")}
            </h2>
            <p className="text-white/55 text-base leading-relaxed">{t("body")}</p>
          </div>
          <div className="flex flex-wrap gap-4 shrink-0">
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-gold text-navy-dark font-semibold px-7 py-3.5 rounded-sm text-sm tracking-wide hover:bg-gold-light transition-colors"
            >
              {t("ctaPrimary")}
            </a>
            <a
              href={`mailto:?subject=${encodeURIComponent("Check out The Originals Collective")}&body=${encodeURIComponent(pageUrl)}`}
              className="inline-block border border-white/25 text-white font-semibold px-7 py-3.5 rounded-sm text-sm tracking-wide hover:border-white/50 transition-colors"
            >
              {t("ctaSecondary")}
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6">
          <p className="text-white/45 text-sm leading-relaxed">
            {t("parentNote")}{" "}
            <Link href={CONTACT_FALLBACK} className="text-gold underline hover:text-gold-light">
              {t("parentLink")}
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export default function YouthCouncilPage() {
  return (
    <>
      <Hero />
      <Marquee />
      <WhatIsIt />
      <Leaders />
      <ActuallyDo />
      <InItForYou />
      <WhyCarlo />
      <Gallery />
      <HowToJoin />
      <Faq />
      <FinalCta />
    </>
  );
}
