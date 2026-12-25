"use client";

import React, { useState } from "react";
import type { BimLocaleData } from "@/features/landing/schema";
import type { PhaseOneMeta } from "@/components/shared/phase-one-shell";
import type { Locale } from "@/lib/types";
import { ScrollRevealInit } from "@/components/shared/scroll-reveal-init";
import { LandingNavbar } from "@/components/shared/landing-navbar";
import { FloatingHotline } from "@/components/shared/floating-hotline";
import { LeadModal } from "@/components/shared/lead-modal";
import { CicFooter } from "@/components/shared/cic-footer";
import { HeroSection } from "@/components/sections/hero-section";
import { ChallengesSection } from "@/components/sections/challenges-section";
import { ServicesSection } from "@/components/sections/services-section";
import { CooperationSection } from "@/components/sections/cooperation-section";
import { TrainingSection } from "@/components/sections/training-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { ClientsSection } from "@/components/sections/clients-section";
import { ContactSection } from "@/components/sections/contact-section";

export function LandingView({ locale, meta, data }: { locale: Locale; meta: PhaseOneMeta; data: BimLocaleData }) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-white text-ink-heading">
      <ScrollRevealInit />
      <LandingNavbar locale={locale} items={data.nav.items} />
      <main id="main-content" className="flex-1 overflow-x-clip">
        <HeroSection data={data.hero} onOpenModal={() => setModalOpen(true)} />
        <ChallengesSection data={data.challenges} />
        <ServicesSection data={data.services} onOpenModal={() => setModalOpen(true)} />
        <CooperationSection data={data.cooperation} onOpenModal={() => setModalOpen(true)} />
        <TrainingSection data={data.training} meta={meta} onOpenModal={() => setModalOpen(true)} />
        <ProjectsSection data={data.projects} />
        <ClientsSection data={data.clients} />
        <ContactSection locale={locale} data={data.contact} meta={meta} />
      </main>
      <CicFooter locale={locale} />
      <FloatingHotline hotline={meta.contact.hotline} hotlineHref={meta.contact.hotlineHref} label="Hotline" />
      <LeadModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        locale={locale}
        title={data.modal.title}
        subtitle={data.modal.subtitle}
        submitLabel={data.modal.submitLabel}
        needType="consultation"
      />
    </div>
  );
}
