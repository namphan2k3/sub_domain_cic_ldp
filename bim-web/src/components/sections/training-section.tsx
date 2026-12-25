import Image from "next/image";
import type { BimLocaleData } from "@/features/landing/schema";
import type { PhaseOneMeta } from "@/components/shared/phase-one-shell";

interface TrainingSectionProps {
  data: BimLocaleData["training"];
  meta: PhaseOneMeta;
  onOpenModal: () => void;
}

export function TrainingSection({ data, meta, onOpenModal }: TrainingSectionProps) {
  return (
    <section id="dao-tao" className="overflow-x-hidden bg-surface-editorial py-14 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div data-reveal="" className="text-center">
          <h2 className="text-heading-section font-extrabold uppercase text-brand-accent-dark">
            {data.title}
          </h2>
          <div aria-hidden="true" className="mx-auto mt-3 h-0.5 w-16 bg-brand-accent" />
        </div>

        <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div data-reveal="left" className="overflow-hidden rounded-2xl shadow-lg">
            <Image
              src="/images/training-photo.jpg"
              alt={data.title}
              width={560}
              height={420}
              className="h-auto w-full object-cover"
            />
          </div>

          <div data-reveal="right" className="space-y-3 text-body-sub text-ink-heading">
            <p className="text-justify leading-[1.6]">{data.intro}</p>
            <ul className="mt-4 list-disc space-y-2.5 pl-4 text-justify leading-[1.6] marker:text-brand-accent">
              {data.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <p className="pt-3 text-ink-heading">
              <strong className="font-bold">{data.contactPrompt}</strong>{" "}
              {meta.contact.consultantName} -{" "}
              <a href={meta.contact.hotlineHref} className="cic-footer-link font-normal text-ink-heading">
                {meta.contact.hotline}
              </a>
            </p>
          </div>
        </div>

        <div data-reveal="" className="mt-10 text-center">
          <button
            type="button"
            onClick={onOpenModal}
            className="fx-btn inline-flex max-w-3xl items-center justify-center rounded-2xl border border-line-warm bg-white px-8 py-3.5 text-caption-min font-normal uppercase text-brand-accent-dark shadow-lg hover:bg-brand-primary-soft"
          >
            {data.ctaBanner}
          </button>
        </div>
      </div>
    </section>
  );
}
