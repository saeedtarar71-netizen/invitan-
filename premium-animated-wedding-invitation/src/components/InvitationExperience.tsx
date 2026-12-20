"use client";

import { MotionConfig } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { markOpened, useSessionOpened } from "@/lib/clientPrefs";
import { IntroCover } from "./IntroCover";
import { LanguageProvider, useI18n } from "./LanguageProvider";
import { SiteHeader } from "./SiteHeader";
import { AnnouncementSection } from "./sections/AnnouncementSection";
import { CoupleSection } from "./sections/CoupleSection";
import { DetailsSection } from "./sections/DetailsSection";
import { Footer } from "./sections/Footer";
import { HeroSection } from "./sections/HeroSection";
import { ScrollProgress } from "./ui";

/**
 * The invitation itself: sealed cover → hero → blessing → the couple →
 * heritage story → date, time & venue → footer.
 *
 * The programme, RSVP form and guest book are intentionally not rendered.
 * Their components (sections/ScheduleSection, RsvpSection, WishesSection) and
 * APIs (/api/rsvp, /api/wishes) are kept in the project, so each section can
 * be switched back on by importing it here.
 */
export default function InvitationExperience() {
  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <Experience />
      </MotionConfig>
    </LanguageProvider>
  );
}

function Experience() {
  const { lang } = useI18n();
  const seenThisSession = useSessionOpened();
  const [opened, setOpened] = useState(false);
  const [coverMounted, setCoverMounted] = useState(true);

  // Lock scrolling until the invitation has been opened.
  useEffect(() => {
    if (opened) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [opened]);

  const handleOpened = useCallback(() => {
    setOpened(true);
    setCoverMounted(false);
    markOpened();
  }, []);

  return (
    <div
      lang={lang}
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="relative min-h-screen overflow-x-hidden bg-jade-950 text-ivory"
    >
      <div aria-hidden={opened ? undefined : true} inert={!opened}>
        <ScrollProgress />
        <SiteHeader />
        <main>
          <HeroSection />
          <AnnouncementSection />
          <CoupleSection />
          <DetailsSection />
        </main>
        <Footer />
      </div>

      {coverMounted && (
        <IntroCover onOpened={handleOpened} skip={seenThisSession} />
      )}
    </div>
  );
}
