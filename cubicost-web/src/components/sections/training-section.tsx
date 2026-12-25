import Image from "next/image";
import type { CubicostLocaleData } from "@/features/landing/schema";
import type { PhaseOneMeta } from "@/components/shared/phase-one-shell";
import { RichText } from "@/components/shared/rich-text";

interface TrainingSectionProps {
  data: CubicostLocaleData["training"];
  meta: PhaseOneMeta;
  onOpenModal: () => void;
}

export function TrainingSection({ data, meta, onOpenModal }: TrainingSectionProps) {
  return (
    <section id="dao-tao" className="relative overflow-hidden bg-white py-14 sm:py-16">
      <Image
        src="/images/training-bg.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center opacity-60"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-brand-navy/50 via-brand-primary/40 to-brand-accent/45"
      />

      <div className="relative mx-auto max-w-[1064px] px-4 sm:px-6">
        <div data-reveal="" className="text-center">
          <h2 className="text-heading-section font-extrabold uppercase text-white drop-shadow-sm">
            {data.title}
          </h2>
          <div aria-hidden="true" className="mx-auto mt-2.5 h-[2px] w-20 bg-white" />
        </div>

        <div
          data-reveal=""
          className="mt-8 grid grid-cols-1 items-center gap-8 rounded-3xl bg-white/85 p-6 shadow-2xl backdrop-blur-sm sm:p-8 lg:grid-cols-[0.95fr_1.05fr]"
        >
          <div className="overflow-hidden rounded-xl shadow-md">
            <Image
              src="/images/training-photo.jpg"
              alt={data.title}
              width={560}
              height={420}
              className="h-auto w-full object-cover"
            />
          </div>

          <div className="space-y-3 text-body-sub text-ink-heading">
            <p className="text-justify leading-[1.6]"><RichText text={data.intro} /></p>
            <ul className="mt-4 list-disc space-y-2.5 pl-4 text-justify leading-[1.6] marker:text-brand-accent">
              {data.bullets.map((b) => (
                <li key={b}><RichText text={b} /></li>
              ))}
            </ul>
            <p className="pt-3 text-ink-heading">
              <strong className="font-bold">{data.contactPrompt}</strong>{" "}
              {meta.contact.consultantName} -{" "}
              <button
                type="button"
                onClick={onOpenModal}
                className="cic-footer-link font-normal text-ink-heading"
              >
                {meta.contact.hotline}
              </button>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
