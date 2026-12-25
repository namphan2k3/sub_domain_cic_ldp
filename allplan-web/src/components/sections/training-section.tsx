import Image from "next/image";
import { ChevronRight } from "lucide-react";
import type { AllplanLocaleData } from "@/features/landing/schema";

export function TrainingSection({ data }: { data: AllplanLocaleData["training"] }) {
  return (
    <section id="dao-tao" className="overflow-x-hidden bg-surface-editorial py-8 lg:py-0">
      <div className="mx-auto grid max-w-[1260px] grid-cols-1 items-center gap-0 lg:grid-cols-[1.18fr_0.82fr] lg:items-stretch">
        <div data-reveal="left" className="overflow-hidden">
          <Image
            src="/images/training-stage.jpg"
            alt={data.title}
            width={760}
            height={500}
            className="h-full min-h-[360px] w-full object-cover lg:min-h-[420px]"
          />
        </div>

        <div data-reveal="right" className="flex flex-col items-center justify-center px-4 py-8 text-center lg:py-10">
          <h2 className="whitespace-nowrap text-heading-section font-extrabold uppercase text-brand-navy">
            {data.title}
          </h2>
          <div className="mt-8 flex flex-col items-center gap-5">
            {data.items.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="allplan-btn fx-btn fx-shine inline-flex w-[260px] items-center justify-center gap-1.5 rounded-lg px-5 py-3 text-body-sub font-bold uppercase text-white shadow-md"
              >
                <span>{item.title}</span>
                <ChevronRight className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
