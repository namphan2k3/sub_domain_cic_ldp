import Image from "next/image";
import type { AllplanLocaleData } from "@/features/landing/schema";

interface HeroSectionProps {
  data: AllplanLocaleData["hero"];
  onOpenTrial: () => void;
}

export function HeroSection({ data, onOpenTrial }: HeroSectionProps) {
  return (
    <section
      id="gioi-thieu"
      className="relative flex min-h-[620px] items-center overflow-hidden bg-white py-14 lg:min-h-[680px]"
    >
      <Image
        src="/images/hero-bg.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-top"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-white/80 sm:bg-transparent"
      />

      <div className="relative mx-auto w-full max-w-[1260px] px-4 sm:px-6">
        <div className="fx-hero-in max-w-[645px]">
          <h1 className="text-center text-[24px] font-bold leading-[1.35] text-ink-heading sm:text-[30px] lg:text-[34px]">
            {data.title}
            <span className="block">{data.subtitle}</span>
          </h1>

          <p className="mt-5 max-w-[605px] text-justify text-body-std leading-[1.6] text-ink-heading">
            {data.description}
          </p>

          <ul className="mt-4 max-w-[625px] list-disc space-y-0.5 pl-4 text-body-std leading-[1.6] font-normal text-ink-heading marker:text-ink-heading">
            {data.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={onOpenTrial}
              className="allplan-btn fx-btn fx-shine inline-flex min-w-[170px] items-center justify-center rounded-lg px-8 py-2.5 text-body-lead font-bold uppercase tracking-wide text-white shadow-lg"
            >
              {data.cta}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
