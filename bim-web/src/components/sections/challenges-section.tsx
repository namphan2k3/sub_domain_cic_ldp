import Image from "next/image";
import type { BimLocaleData } from "@/features/landing/schema";
import { revealDelay } from "@/lib/motion";

export function ChallengesSection({ data }: { data: BimLocaleData["challenges"] }) {
  return (
    <section id="thuc-trang" className="bg-surface-editorial py-14 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div data-reveal="" className="text-center">
          <h2 className="mx-auto max-w-xl text-heading-section font-extrabold uppercase text-brand-accent-dark">
            {data.title}
          </h2>
          <div aria-hidden="true" className="mx-auto mt-3 h-0.5 w-20 bg-brand-accent" />
        </div>

        <div className="relative mt-12 grid grid-cols-1 gap-y-10 md:grid-cols-2 md:gap-x-16 md:gap-y-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 left-1/2 top-4 hidden w-px -translate-x-1/2 bg-line md:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-4 right-4 top-1/2 hidden h-px -translate-y-1/2 bg-line md:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 hidden h-8 w-8 -translate-x-1/2 -translate-y-1/2 bg-surface-editorial md:block"
          />

          {data.items.map((item, idx) => (
            <div
              key={item.id}
              data-reveal=""
              style={revealDelay(idx * 80)}
              className="group relative text-center"
            >
              <Image
                src={item.icon}
                alt={item.title}
                width={64}
                height={64}
                className="fx-icon mx-auto h-16 w-16 object-contain"
              />
              <h3 className="mt-4 text-title-card font-bold text-brand-accent">{item.title}</h3>
              <p className="mt-3 text-justify text-body-sub leading-[1.6] text-ink-body">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
