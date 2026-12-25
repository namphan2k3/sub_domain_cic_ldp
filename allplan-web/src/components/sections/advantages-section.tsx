import Image from "next/image";
import type { AllplanLocaleData } from "@/features/landing/schema";
import { revealDelay } from "@/lib/motion";

export function AdvantagesSection({ data }: { data: AllplanLocaleData["advantages"] }) {
  return (
    <section id="loi-the" className="bg-surface-editorial py-14 sm:py-16">
      <div className="mx-auto max-w-[1260px] px-4 sm:px-6">
        <h2 data-reveal="" className="text-center text-heading-section font-extrabold uppercase text-brand-navy">
          {data.title}
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-x-12 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((item, idx) => (
            <div
              key={item.id}
              data-reveal=""
              style={revealDelay(idx * 70)}
              className="group text-center"
            >
              <Image
                src={item.icon}
                alt={item.title}
                width={72}
                height={72}
                className="fx-icon mx-auto h-[72px] w-[72px] object-contain"
              />
              <h3 className="mt-4 text-title-card font-bold text-brand-navy">{item.title}</h3>
              <p className="mt-2.5 text-justify text-body-sub leading-[1.6] text-ink-body">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
