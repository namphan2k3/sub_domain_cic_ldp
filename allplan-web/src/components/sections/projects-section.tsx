"use client";

import React, { useState } from "react";
import type { AllplanLocaleData } from "@/features/landing/schema";
import { ProjectCarousel } from "@/components/shared/project-carousel";
import { ProjectLightbox, type LightboxProject } from "@/components/shared/project-lightbox";

export function ProjectsSection({ data }: { data: AllplanLocaleData["projects"] }) {
  const [selected, setSelected] = useState<LightboxProject | null>(null);

  return (
    <section id="du-an" className="bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6">
        <h2 data-reveal="" className="text-center text-heading-section font-extrabold uppercase text-brand-navy">
          {data.title}
        </h2>

        <div data-reveal="" className="mt-10">
          <ProjectCarousel
            items={data.items}
            onSelect={(item) => setSelected({ id: item.id, title: item.title, image: item.image })}
          />
        </div>
      </div>

      <ProjectLightbox project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
