"use client";

import { useTranslations } from "next-intl";
import { FiFacebook, FiMail, FiLinkedin } from "react-icons/fi";
import { MinimalistHero } from "@/components/shared/minimalist-hero";

export default function HomeHero() {
  const t = useTranslations("home.hero");

  return (
    <MinimalistHero
      logoText="FoC."
      navLinks={[
        { label: t("navHome"), href: "/" },
        { label: t("navCarlo"), href: "/carlo" },
        { label: t("navMiracles"), href: "/eucharistic-miracles" },
        { label: t("navAbout"), href: "/about" },
      ]}
      mainText={t("mainText")}
      readMoreLink="#mission"
      onReadMoreClick={(e) => {
        e.preventDefault();
        const target = document.getElementById("mission");
        if (!target) return;

        const startY = window.scrollY;
        const targetY = startY + target.getBoundingClientRect().top;
        const distance = targetY - startY;
        const duration = 220;
        let startTime: number | null = null;

        const easeInOutQuad = (t: number) =>
          t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

        function step(timestamp: number) {
          if (startTime === null) startTime = timestamp;
          const elapsed = timestamp - startTime;
          const progress = Math.min(elapsed / duration, 1);
          window.scrollTo(0, startY + distance * easeInOutQuad(progress));
          if (progress < 1) requestAnimationFrame(step);
        }

        requestAnimationFrame(step);
      }}
      imageSrc="/home/carloheropic0.png"
      imageAlt={t("imageAlt")}
      overlayText={{ part1: t("overlayPart1"), part2: t.raw("overlayWords") as string[] }}
      socialLinks={[
        { icon: FiFacebook, href: "https://www.facebook.com/friendsofstcarlo" },
        { icon: FiMail, href: "/contact" },
        { icon: FiLinkedin, href: "https://www.linkedin.com/company/friendsofstcarlo/" },
      ]}
      locationText={t("locationText")}
    />
  );
}
