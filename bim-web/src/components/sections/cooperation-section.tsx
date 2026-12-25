import Image from "next/image";
import type { BimLocaleData } from "@/features/landing/schema";
import { revealDelay } from "@/lib/motion";

interface CooperationSectionProps {
  data: BimLocaleData["cooperation"];
  onOpenModal: () => void;
}

export function CooperationSection({ data, onOpenModal }: CooperationSectionProps) {
  const topSteps = data.steps.slice(0, 2);
  const bottomSteps = data.steps.slice(2);

  return (
    <section id="hop-tac" className="relative overflow-hidden bg-white py-14 sm:py-16">
      <Image
        src="/images/coop-bg.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-top opacity-30"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-brand-primary/20" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div data-reveal="" className="text-center">
          <h2 className="text-heading-section font-extrabold uppercase text-brand-navy">
            {data.title}
          </h2>
          <div aria-hidden="true" className="mx-auto mt-3 h-0.5 w-16 bg-brand-navy/80" />
        </div>

        <div className="mx-auto mt-10 grid max-w-[740px] grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-10">
          {topSteps.map((s, idx) => (
            <div
              key={s.step}
              data-reveal=""
              style={revealDelay(idx * 80)}
              className="fx-lift flex min-h-[118px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-brand-navy/60 bg-white/55 px-5 py-4 text-center backdrop-blur-[2px] hover:border-brand-accent"
            >
              <p className="text-body-lead font-bold text-brand-navy">{s.step}</p>
              <p className="mt-1 text-body-sub leading-[1.55] text-ink-heading">{s.title}</p>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-6 grid max-w-[1060px] grid-cols-1 gap-6 sm:grid-cols-3">
          {bottomSteps.map((s, idx) => (
            <div
              key={s.step}
              data-reveal=""
              style={revealDelay((idx + 2) * 80)}
              className="fx-lift flex min-h-[118px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-brand-navy/60 bg-white/55 px-5 py-4 text-center backdrop-blur-[2px] hover:border-brand-accent"
            >
              <p className="text-body-lead font-bold text-brand-navy">{s.step}</p>
              <p className="mt-1 text-body-sub leading-[1.55] text-ink-heading">{s.title}</p>
            </div>
          ))}
        </div>

        <div data-reveal="" className="mt-10 text-center">
          <button
            type="button"
            onClick={onOpenModal}
            className="cic-gradient-btn fx-btn fx-shine inline-flex min-w-[220px] items-center justify-center rounded-lg px-8 py-3 text-body-lead font-bold uppercase text-white shadow-lg"
          >
            {data.subtitle}
          </button>
        </div>
      </div>
    </section>
  );
}
