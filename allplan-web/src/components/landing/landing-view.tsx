"use client";

import React, { useState } from "react";
import Image from "next/image";
import type { AllplanLocaleData } from "@/features/landing/schema";
import type { PhaseOneMeta } from "@/components/shared/phase-one-shell";
import type { Locale } from "@/lib/types";
import { ScrollRevealInit } from "@/components/shared/scroll-reveal-init";
import { LandingNavbar } from "@/components/shared/landing-navbar";
import { LeadModal } from "@/components/shared/lead-modal";
import { CicFooter } from "@/components/shared/cic-footer";
import { HeroSection } from "@/components/sections/hero-section";
import { AdvantagesSection } from "@/components/sections/advantages-section";
import { TechnicalSections } from "@/components/sections/technical-sections";
import { TrialBannerSection } from "@/components/sections/trial-banner-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { TrainingSection } from "@/components/sections/training-section";
import { ContactSection } from "@/components/sections/contact-section";

interface LandingViewProps {
  locale: Locale;
  meta: PhaseOneMeta;
  data: AllplanLocaleData;
}

export function LandingView({ locale, meta, data }: LandingViewProps) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-white text-ink-heading">
      <ScrollRevealInit />

      <LandingNavbar
        items={data.nav.items}
        logoSrc="/images/allplan-logo.png"
        logoAlt="Allplan Engineering"
      />

      <main id="main-content" className="flex-1 overflow-x-clip">
        <HeroSection data={data.hero} onOpenTrial={() => setModalOpen(true)} />
        <AdvantagesSection data={data.advantages} />
        <TechnicalSections blocks={data.technicalBlocks} />
        <TrialBannerSection data={data.trial} onOpenTrial={() => setModalOpen(true)} />
        <ProjectsSection data={data.projects} />
        <TrainingSection data={data.training} />
        <ContactSection locale={locale} data={data.contact} meta={meta} />
      </main>

      <CicFooter locale={locale} />

      <button
        type="button"
        onClick={() => setModalOpen(true)}
        aria-label={data.hero.cta}
        title={data.hero.cta}
        className="group fixed bottom-5 left-5 z-40 inline-flex h-[54px] w-[54px] items-center justify-center rounded-full focus:outline-none sm:bottom-8 sm:left-auto sm:right-6"
      >
        <span className="fx-bounce block h-full w-full drop-shadow-xl transition-transform duration-200 group-hover:scale-105">
          <Image
            src="/images/hero-download.png"
            alt={data.hero.cta}
            width={54}
            height={54}
            className="h-full w-full object-contain"
          />
        </span>
      </button>

      <LeadModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        locale={locale}
        title={data.modal.title}
        subtitle={data.modal.subtitle}
        submitLabel={data.modal.submitLabel}
        needType="trial"
      />
    </div>
  );
}
