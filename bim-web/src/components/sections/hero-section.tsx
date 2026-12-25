import Image from "next/image";
import type { BimLocaleData } from "@/features/landing/schema";
import { RichText } from "@/components/shared/rich-text";

interface HeroSectionProps {
  data: BimLocaleData["hero"];
  onOpenModal: () => void;
}

export function HeroSection({ data, onOpenModal }: HeroSectionProps) {
  return (
    <section
      id="gioi-thieu"
      className="relative flex min-h-[600px] flex-col items-center justify-center overflow-hidden bg-white py-12 sm:py-16"
    >
      <Image
        src="/images/hero-bg.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center brightness-110"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-brand-primary/20" />

      <div className="relative mx-auto w-full max-w-5xl px-4 sm:px-6">
        <div className="fx-hero-in rounded-3xl bg-white/85 px-6 py-8 shadow-2xl backdrop-blur-sm sm:px-10 sm:py-10">
          <h1 className="text-center text-display-hero font-extrabold uppercase text-brand-accent">
            {data.title}
          </h1>

          <div className="mt-6 grid grid-cols-1 items-center gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="fx-float relative mx-auto w-full max-w-md" style={{ aspectRatio: "773 / 650" }}>
              <Image
                src="/images/hero-pc.png"
                alt=""
                fill
                priority
                sizes="(max-width: 768px) 100vw, 440px"
                className="object-contain"
                aria-hidden="true"
              />
              <div className="absolute left-[2.6%] top-[3.5%] h-[71.6%] w-[94.8%] overflow-hidden bg-white">
                <Image
                  src="/images/hero-bim-screen.png"
                  alt={data.title}
                  fill
                  priority
                  sizes="(max-width: 768px) 90vw, 400px"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="space-y-3 text-justify text-body-sub leading-[1.65] text-ink-heading">
              {data.paragraphs.map((p) => (
                <p key={p}><RichText text={p} /></p>
              ))}
            </div>
          </div>

          <div className="mt-7 flex justify-center">
            <button
              type="button"
              onClick={onOpenModal}
              className="cic-gradient-btn fx-btn fx-shine inline-flex min-w-[200px] items-center justify-center rounded-lg px-9 py-3 text-body-lead font-bold uppercase text-white shadow-xl"
            >
              {data.cta}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
