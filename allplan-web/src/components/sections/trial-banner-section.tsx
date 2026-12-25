import Image from "next/image";
import type { AllplanLocaleData } from "@/features/landing/schema";

interface TrialBannerSectionProps {
  data: AllplanLocaleData["trial"];
  onOpenTrial: () => void;
}

export function TrialBannerSection({ data, onOpenTrial }: TrialBannerSectionProps) {
  return (
    <section id="dung-thu" className="relative flex min-h-[540px] items-center overflow-hidden bg-white py-14 sm:py-16">
      <Image
        src="/images/trial-bg.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-top opacity-35 brightness-125"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-white/50 sm:bg-transparent" />

      <div className="relative mx-auto w-full max-w-[1160px] px-4 sm:px-6">
        <h2 data-reveal="" className="text-center text-heading-section font-extrabold uppercase text-brand-navy">
          {data.title}
        </h2>

        <div className="mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div data-reveal="left" className="space-y-4 text-body-std text-ink-heading">
            <p className="text-justify leading-[1.6]">{data.intro}</p>
            <ul className="space-y-3.5 leading-[1.6] font-normal text-ink-heading">
              {data.bullets.map((b) => (
                <li key={b}>&gt; {b}</li>
              ))}
            </ul>
            <p className="pt-1 text-justify font-bold leading-[1.6] text-ink-heading">{data.note}</p>
            <div className="pt-3 text-center">
              <button
                type="button"
                onClick={onOpenTrial}
                className="allplan-btn fx-btn fx-shine inline-flex min-w-[160px] items-center justify-center rounded-lg px-8 py-2.5 text-body-lead font-bold uppercase text-white shadow-md"
              >
                {data.cta}
              </button>
            </div>
          </div>

          <div data-reveal="right" className="flex justify-center">
            <Image
              src="/images/cd-mockup.png"
              alt={data.title}
              width={400}
              height={400}
              className="fx-float h-auto w-72 object-contain drop-shadow-xl sm:w-[360px] lg:w-[400px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
