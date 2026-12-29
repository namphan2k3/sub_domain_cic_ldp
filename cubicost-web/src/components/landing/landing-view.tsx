"use client";

import React, { useState } from "react";
import Image from "next/image";
import type { CubicostLocaleData } from "@/features/landing/schema";
import type { PhaseOneMeta } from "@/components/shared/phase-one-shell";
import type { Locale } from "@/lib/types";
import { ScrollRevealInit } from "@/components/shared/scroll-reveal-init";
import { LandingNavbar } from "@/components/shared/landing-navbar";
import { LeadModal } from "@/components/shared/lead-modal";
import { CicFooter } from "@/components/shared/cic-footer";
import { HeroSection } from "@/components/sections/hero-section";
import { AdvantagesSection } from "@/components/sections/advantages-section";
import { SmartFeaturesSection } from "@/components/sections/smart-features-section";
import { VerificationMoreSection } from "@/components/sections/verification-more-section";
import { TrainingSection } from "@/components/sections/training-section";
import { ClientsSection } from "@/components/sections/clients-section";
import { ContactSection } from "@/components/sections/contact-section";

export function LandingView({ locale, meta, data }: { locale: Locale; meta: PhaseOneMeta; data: CubicostLocaleData }) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-white text-ink-heading">
      <ScrollRevealInit />
      <LandingNavbar items={data.nav.items} />
      <main id="main-content" className="flex-1 overflow-x-clip">
        <HeroSection data={data.hero} onOpenModal={() => setModalOpen(true)} />
        <AdvantagesSection data={data.advantages} />
        <SmartFeaturesSection data={data.smartFeatures} />
        <VerificationMoreSection data={data.verificationAndMore} />
        <TrainingSection data={data.training} meta={meta} onOpenModal={() => setModalOpen(true)} />
        <ClientsSection data={data.clients} />
        <ContactSection locale={locale} data={data.contact} meta={meta} />
      </main>
      <CicFooter locale={locale} />
      <button
        type="button"
        onClick={() => setModalOpen(true)}
        aria-label={data.hero.cta}
        className="group fixed bottom-4 left-4 z-40 w-32 sm:bottom-5 sm:left-5 sm:w-44 focus:outline-none"
      >
        <span className="fx-swing block w-full">
          <Image
            src="/images/floating-quote.png"
            alt={data.hero.cta}
            width={200}
            height={100}
            className="h-auto w-full object-contain drop-shadow-lg"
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
