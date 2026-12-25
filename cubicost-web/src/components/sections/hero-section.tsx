import Image from "next/image";
import type { CubicostLocaleData } from "@/features/landing/schema";
import { RichText } from "@/components/shared/rich-text";

interface HeroSectionProps {
  data: CubicostLocaleData["hero"];
  onOpenModal: () => void;
}

export function HeroSection({ data, onOpenModal }: HeroSectionProps) {
  return (
    <section
      id="gioi-thieu"
      className="relative flex min-h-[580px] flex-col items-center justify-center overflow-hidden bg-white py-12 sm:py-16"
    >
      <Image
        src="/images/hero-bg.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center opacity-75"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-brand-primary/20" />

      <div className="relative mx-auto w-full max-w-[1100px] px-4 sm:px-6">
        <div className="fx-hero-in rounded-3xl bg-white/80 px-6 py-8 shadow-2xl backdrop-blur-sm sm:px-10 sm:py-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
            <div className="text-center lg:text-left">
              <p className="text-center text-title-card font-extrabold uppercase tracking-wide text-brand-navy">
                {data.eyebrow}
              </p>
              <h1 className="sr-only">{data.title}</h1>
              <Image
                src="/images/cubicost-logo.png"
                alt="Cubicost"
                width={320}
                height={90}
                priority
                className="mx-auto mt-2 h-14 w-auto object-contain sm:h-16"
              />
              <p className="mt-5 text-justify text-body-sub leading-[1.65] text-ink-heading">
                <RichText text={data.description} />
              </p>
              <p className="mt-3 text-body-sub font-extrabold text-brand-navy">
                {data.vietnameseBadge}
              </p>
            </div>

            <div className="space-y-5">
              {data.modules.map((mod) => (
                <div key={mod.id} className="group flex flex-col items-start gap-1">
                  <Image
                    src={mod.image}
                    alt={mod.code}
                    width={160}
                    height={46}
                    priority
                    className="fx-icon h-9 w-auto object-contain sm:h-10"
                  />
                  <p className="text-body-sub font-bold text-ink-heading">{mod.title}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-7 flex justify-center">
            <button
              type="button"
              onClick={onOpenModal}
              className="cic-gradient-btn fx-btn fx-shine inline-flex min-w-[200px] items-center justify-center rounded-lg px-8 py-3 text-body-lead font-bold uppercase text-white shadow-xl"
            >
              {data.cta}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
