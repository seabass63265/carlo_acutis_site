"use client";
import { useState, useEffect, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { usePathname } from "@/i18n/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useSvgWipe } from "@/components/shared/SvgWipeProvider";
import { useTranslations } from "next-intl";

function GlobeIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

type NavTheme = {
  bg: string;
  scrollBg: string;
  mobileBg: string;
  logoText: string;
  linkText: string;
  linkHover: string;
  divider: string;
  /** Optional overrides applied once the header goes solid (scrolled/mobile open). Falls back to the base colors above when omitted. */
  scrollLogoText?: string;
  scrollLinkText?: string;
  scrollLinkHover?: string;
  scrollDivider?: string;
};

const PAGE_THEMES: Record<string, NavTheme> = {
  "/": {
    bg: "bg-transparent",
    scrollBg: "bg-cream/95 backdrop-blur-sm",
    mobileBg: "bg-cream",
    logoText: "text-navy",
    linkText: "text-navy/50",
    linkHover: "hover:text-navy",
    divider: "border-navy/10",
  },
  "/about": {
    bg: "bg-transparent",
    scrollBg: "bg-cream/95 backdrop-blur-sm",
    mobileBg: "bg-cream",
    logoText: "text-navy",
    linkText: "text-navy/50",
    linkHover: "hover:text-navy",
    divider: "border-navy/10",
  },
  "/carlo": {
    bg: "bg-transparent",
    scrollBg: "bg-[#EFE5D6]/95 backdrop-blur-sm",
    mobileBg: "bg-[#EFE5D6]",
    logoText: "text-[#F5F0E6]",
    linkText: "text-[#F5F0E6]/60",
    linkHover: "hover:text-[#F5F0E6]",
    divider: "border-white/10",
    scrollLogoText: "text-[#222222]",
    scrollLinkText: "text-[#222222]/50",
    scrollLinkHover: "hover:text-[#222222]",
    scrollDivider: "border-[#222222]/10",
  },
  "/eucharistic-miracles": {
    bg: "bg-transparent",
    scrollBg: "bg-navy-dark/90 backdrop-blur-sm",
    mobileBg: "bg-navy-dark",
    logoText: "text-white",
    linkText: "text-white/60",
    linkHover: "hover:text-white",
    divider: "border-white/10",
  },
  "/programs": {
    bg: "bg-transparent",
    scrollBg: "bg-navy-dark/90 backdrop-blur-sm",
    mobileBg: "bg-navy-dark",
    logoText: "text-white",
    linkText: "text-white/60",
    linkHover: "hover:text-white",
    divider: "border-white/10",
  },
  "/partner-with-us": {
    bg: "bg-transparent",
    scrollBg: "bg-navy-dark/90 backdrop-blur-sm",
    mobileBg: "bg-navy-dark",
    logoText: "text-white",
    linkText: "text-white/60",
    linkHover: "hover:text-white",
    divider: "border-white/10",
  },
  "/contact": {
    bg: "bg-[#1C1C2E]",
    scrollBg: "bg-[#1C1C2E]",
    mobileBg: "bg-[#1C1C2E]",
    logoText: "text-white",
    linkText: "text-white/50",
    linkHover: "hover:text-white",
    divider: "border-white/10",
  },
  "/donate": {
    bg: "bg-transparent",
    scrollBg: "bg-cream/95 backdrop-blur-sm",
    mobileBg: "bg-cream",
    logoText: "text-navy",
    linkText: "text-navy/50",
    linkHover: "hover:text-navy",
    divider: "border-navy/10",
  },
  "/youth-council": {
    bg: "bg-transparent",
    scrollBg: "bg-navy-dark/90 backdrop-blur-sm",
    mobileBg: "bg-navy-dark",
    logoText: "text-white",
    linkText: "text-white/60",
    linkHover: "hover:text-white",
    divider: "border-white/10",
  },
};

function LanguageSwitcher({ theme }: { theme: NavTheme }) {
  const t = useTranslations("nav");
  const params = useParams();
  const router = useRouter();
  const locale = (params?.locale as string | undefined)?.toUpperCase() ?? "EN";

  function handleClick() {
    localStorage.removeItem("carlo-locale");
    router.push("/");
  }

  return (
    <button
      onClick={handleClick}
      className={`flex items-center gap-1.5 transition-colors duration-200 group ${theme.linkText} ${theme.linkHover}`}
      aria-label={t("changeLanguage")}
    >
      <span className={`transition-colors duration-200 ${theme.linkText} ${theme.linkHover}`}>
        <GlobeIcon />
      </span>
      <span className="text-[10px] font-sans tracking-[0.15em] font-medium">{locale}</span>
    </button>
  );
}

function CrossIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M14 2V26M7 9H21" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export default function Navbar() {
  const t = useTranslations("nav");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [carloVideo, setCarloVideo] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);
  const carloVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (carloVideo) {
      carloVideoRef.current?.play().catch(() => {});
    }
  }, [carloVideo]);
  const [carloDropdownOpen, setCarloDropdownOpen] = useState(false);
  const [mobileCarloOpen, setMobileCarloOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { trigger: wipeTo } = useSvgWipe();

  const rawTheme = PAGE_THEMES[pathname as keyof typeof PAGE_THEMES] ?? PAGE_THEMES["/about"];

  function handleCarloClick(e: React.MouseEvent) {
    e.preventDefault();
    setCarloVideo(true);
    setFadeOut(false);
  }

  function handleVideoEnd() {
    setFadeOut(true);
    setTimeout(() => {
      router.push("/carlo");
      // Keep overlay up — dismissed by the pathname effect below
    }, 800);
  }

  // Dismiss overlay once the Carlo page has actually rendered
  useEffect(() => {
    if (carloVideo && pathname === "/carlo") {
      const t = setTimeout(() => {
        setCarloVideo(false);
        setFadeOut(false);
      }, 80);
      return () => clearTimeout(t);
    }
  }, [pathname, carloVideo]);

  // Listen for CarloStoryButton (and any other trigger) firing the event
  useEffect(() => {
    function onCarloClick() {
      setCarloVideo(true);
      setFadeOut(false);
    }
    window.addEventListener("carlo-story-click", onCarloClick);
    return () => window.removeEventListener("carlo-story-click", onCarloClick);
  }, []);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 70);
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMobileCarloOpen(false);
  }, [pathname]);

  // On the About page, keep the fixed navbar hidden until AboutHero's image
  // cascade settles — otherwise it overlaps the busy photo animation.
  const [heroReady, setHeroReady] = useState(pathname !== "/about");
  useEffect(() => {
    if (pathname !== "/about") {
      setHeroReady(true);
      return;
    }
    setHeroReady(false);
    function onReady() {
      setHeroReady(true);
    }
    window.addEventListener("about-hero-images-done", onReady);
    const fallback = setTimeout(onReady, 9000);
    return () => {
      window.removeEventListener("about-hero-images-done", onReady);
      clearTimeout(fallback);
    };
  }, [pathname]);

  const solid = scrolled || mobileOpen;

  const theme: NavTheme = solid
    ? {
        ...rawTheme,
        logoText: rawTheme.scrollLogoText ?? rawTheme.logoText,
        linkText: rawTheme.scrollLinkText ?? rawTheme.linkText,
        linkHover: rawTheme.scrollLinkHover ?? rawTheme.linkHover,
        divider: rawTheme.scrollDivider ?? rawTheme.divider,
      }
    : rawTheme;

  return (
    <>
    {/* ── Carlo intro video overlay ── */}
    <AnimatePresence>
      {carloVideo && (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] bg-black"
        >
          <video
            ref={carloVideoRef}
            src="/cameravideo.mp4"
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover"
            onEnded={handleVideoEnd}
            onError={() => { setCarloVideo(false); router.push("/carlo"); }}
          />
          <motion.div
            className="absolute inset-0 bg-black pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: fadeOut ? 1 : 0 }}
            transition={{ duration: 1.0, ease: [0.4, 0, 0.2, 1] }}
          />
          {!fadeOut && (
            <motion.button
              type="button"
              onClick={handleVideoEnd}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.4 }}
              className="absolute bottom-6 right-6 z-10 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold tracking-widest uppercase backdrop-blur-sm border border-white/25 transition-colors"
            >
              {t("skip")}
            </motion.button>
          )}
        </motion.div>
      )}
    </AnimatePresence>

    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        solid ? theme.scrollBg : theme.bg
      } ${heroReady ? "opacity-100" : "opacity-0 pointer-events-none"}`}
    >
      <div className="w-full px-4 lg:px-14 flex items-center justify-between h-16 lg:h-[88px]">

        {/* ── Logo ── */}
        <button onClick={() => wipeTo("/")} className="flex items-center gap-1.5 lg:gap-3.5 group shrink-0">
          <span className="text-gold transition-transform duration-300 group-hover:scale-110 scale-75 lg:scale-100 origin-left shrink-0">
            <CrossIcon />
          </span>
          <div className="leading-none">
            <p className={`font-serif font-semibold tracking-tighter lg:tracking-wide transition-colors duration-500 text-[11px] lg:text-[16px] whitespace-nowrap ${theme.logoText}`}>
              {t("brand")}
            </p>
            <p className="hidden lg:block text-gold text-[10px] font-sans tracking-[0.05em] mt-[3px] text-left leading-tight whitespace-nowrap">
              {t("tagline")}
            </p>
          </div>
        </button>

        {/* ── Desktop nav ── */}
        <nav className="hidden lg:flex items-center gap-9">
          <button
            onClick={() => wipeTo("/about")}
            className={`text-[11px] font-sans font-medium tracking-[0.2em] uppercase transition-colors duration-200 ${
              pathname === "/about" ? "text-gold" : `${theme.linkText} ${theme.linkHover}`
            }`}
          >
            {t("aboutUs")}
          </button>

          <div
            className="relative"
            onMouseEnter={() => setCarloDropdownOpen(true)}
            onMouseLeave={() => setCarloDropdownOpen(false)}
          >
            <button
              onClick={handleCarloClick}
              className={`flex items-center gap-1 text-[11px] font-sans font-medium tracking-[0.2em] uppercase transition-colors duration-200 ${
                pathname === "/carlo" || pathname === "/eucharistic-miracles" ? "text-gold" : `${theme.linkText} ${theme.linkHover}`
              }`}
            >
              {t("carloStory")}
              <svg
                width="9"
                height="9"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`transition-transform duration-200 ${carloDropdownOpen ? "rotate-180" : ""}`}
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>

            <div
              className={`absolute top-full left-0 pt-3 transition-all duration-150 ${
                carloDropdownOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-1"
              }`}
            >
              <div className="bg-white rounded-sm shadow-lg shadow-navy/10 border border-navy/5 py-2 min-w-[150px]">
                <button
                  onClick={() => { setCarloDropdownOpen(false); wipeTo("/eucharistic-miracles"); }}
                  className={`block w-full text-left px-4 py-2.5 text-[11px] font-sans font-medium tracking-[0.15em] uppercase transition-colors duration-150 ${
                    pathname === "/eucharistic-miracles" ? "text-gold" : "text-navy/60 hover:text-navy hover:bg-cream"
                  }`}
                >
                  {t("miracles")}
                </button>
              </div>
            </div>
          </div>

          <button
            onClick={() => wipeTo("/programs")}
            className={`text-[11px] font-sans font-medium tracking-[0.2em] uppercase transition-colors duration-200 ${
              pathname === "/programs" ? "text-gold" : `${theme.linkText} ${theme.linkHover}`
            }`}
          >
            {t("programs")}
          </button>

          <button
            onClick={() => wipeTo("/youth-council")}
            className={`text-[11px] font-sans font-medium tracking-[0.2em] uppercase transition-colors duration-200 ${
              pathname === "/youth-council" ? "text-gold" : `${theme.linkText} ${theme.linkHover}`
            }`}
          >
            {t("youthCouncil")}
          </button>

          <button
            onClick={() => wipeTo("/partner-with-us")}
            className={`text-[11px] font-sans font-medium tracking-[0.2em] uppercase transition-colors duration-200 ${
              pathname === "/partner-with-us" ? "text-gold" : `${theme.linkText} ${theme.linkHover}`
            }`}
          >
            {t("partnerWithUs")}
          </button>

          <button
            onClick={() => wipeTo("/contact")}
            className={`text-[11px] font-sans font-medium tracking-[0.2em] uppercase transition-colors duration-200 ${
              pathname === "/contact" ? "text-gold" : `${theme.linkText} ${theme.linkHover}`
            }`}
          >
            {t("contact")}
          </button>

          <button
            onClick={() => wipeTo("/donate")}
            className={`text-[11px] font-semibold tracking-[0.2em] uppercase transition-colors duration-200 ${
              pathname === "/donate" ? `${theme.logoText}` : "text-gold/80 hover:text-gold"
            }`}
          >
            {t("donate")}
          </button>

          <LanguageSwitcher theme={theme} />
        </nav>

        {/* ── Mobile hamburger ── */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`lg:hidden p-2 -mr-2 transition-colors duration-500 ${theme.logoText}`}
          aria-label={t("menuToggle")}
        >
          <div className="relative w-5 h-[14px]">
            <span className={`absolute inset-x-0 h-[2px] bg-current rounded-full transition-all duration-300 ${mobileOpen ? "top-[6px] rotate-45" : "top-0"}`} />
            <span className={`absolute inset-x-0 h-[2px] bg-current rounded-full top-[6px] transition-all duration-300 ${mobileOpen ? "opacity-0 scale-x-0" : ""}`} />
            <span className={`absolute inset-x-0 h-[2px] bg-current rounded-full transition-all duration-300 ${mobileOpen ? "top-[6px] -rotate-45" : "top-[12px]"}`} />
          </div>
        </button>
      </div>

      {/* ── Mobile menu ── */}
      <div className={`lg:hidden border-t overflow-hidden transition-all duration-300 ${theme.mobileBg} ${theme.divider} ${mobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
        <div className="px-8 py-6 flex flex-col gap-1">
          <button
            onClick={() => { setMobileOpen(false); wipeTo("/about"); }}
            className={`py-3.5 text-[11px] font-sans font-medium tracking-[0.2em] uppercase border-b text-left transition-colors duration-200 ${theme.divider} ${pathname === "/about" ? "text-gold" : `${theme.linkText} ${theme.linkHover}`}`}
          >
            {t("aboutUs")}
          </button>
          <div className={`border-b ${theme.divider}`}>
            <div className="flex items-center justify-between">
              <button
                onClick={() => { setMobileOpen(false); handleCarloClick({ preventDefault: () => {} } as React.MouseEvent); }}
                className={`py-3.5 text-[11px] font-sans font-medium tracking-[0.2em] uppercase text-left transition-colors duration-200 ${pathname === "/carlo" || pathname === "/eucharistic-miracles" ? "text-gold" : `${theme.linkText} ${theme.linkHover}`}`}
              >
                {t("carloStory")}
              </button>
              <button
                onClick={() => setMobileCarloOpen(!mobileCarloOpen)}
                aria-label={t("miracles")}
                className={`p-3.5 -mr-3.5 transition-colors duration-200 ${theme.linkText} ${theme.linkHover}`}
              >
                <svg
                  width="11"
                  height="11"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`transition-transform duration-200 ${mobileCarloOpen ? "rotate-180" : ""}`}
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
            </div>
            <div className={`overflow-hidden transition-all duration-200 ${mobileCarloOpen ? "max-h-16 opacity-100 pb-3" : "max-h-0 opacity-0"}`}>
              <button
                onClick={() => { setMobileOpen(false); wipeTo("/eucharistic-miracles"); }}
                className={`pl-4 text-[11px] font-sans font-medium tracking-[0.15em] uppercase text-left transition-colors duration-200 block ${pathname === "/eucharistic-miracles" ? "text-gold" : `${theme.linkText} ${theme.linkHover}`}`}
              >
                {t("miracles")}
              </button>
            </div>
          </div>
          <button
            onClick={() => { setMobileOpen(false); wipeTo("/programs"); }}
            className={`py-3.5 text-[11px] font-sans font-medium tracking-[0.2em] uppercase border-b text-left transition-colors duration-200 ${theme.divider} ${pathname === "/programs" ? "text-gold" : `${theme.linkText} ${theme.linkHover}`}`}
          >
            {t("programs")}
          </button>
          <button
            onClick={() => { setMobileOpen(false); wipeTo("/youth-council"); }}
            className={`py-3.5 text-[11px] font-sans font-medium tracking-[0.2em] uppercase border-b text-left transition-colors duration-200 ${theme.divider} ${pathname === "/youth-council" ? "text-gold" : `${theme.linkText} ${theme.linkHover}`}`}
          >
            {t("youthCouncil")}
          </button>
          <button
            onClick={() => { setMobileOpen(false); wipeTo("/partner-with-us"); }}
            className={`py-3.5 text-[11px] font-sans font-medium tracking-[0.2em] uppercase border-b text-left transition-colors duration-200 ${theme.divider} ${pathname === "/partner-with-us" ? "text-gold" : `${theme.linkText} ${theme.linkHover}`}`}
          >
            {t("partnerWithUs")}
          </button>
          <button
            onClick={() => { setMobileOpen(false); wipeTo("/contact"); }}
            className={`py-3.5 text-[11px] font-sans font-medium tracking-[0.2em] uppercase border-b text-left transition-colors duration-200 ${theme.divider} ${pathname === "/contact" ? "text-gold" : `${theme.linkText} ${theme.linkHover}`}`}
          >
            {t("contact")}
          </button>
          <button
            onClick={() => { setMobileOpen(false); wipeTo("/donate"); }}
            className="py-3.5 text-[11px] font-semibold tracking-[0.2em] uppercase text-gold text-left"
          >
            {t("donate")}
          </button>
          <div className={`mt-4 pt-4 border-t ${theme.divider}`}>
            <LanguageSwitcher theme={theme} />
          </div>
        </div>
      </div>
    </header>
    </>
  );
}
