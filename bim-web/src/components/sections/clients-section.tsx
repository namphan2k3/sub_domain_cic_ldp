import Image from "next/image";
import type { BimLocaleData } from "@/features/landing/schema";

export function ClientsSection({ data }: { data: BimLocaleData["clients"] }) {
  return (
    <section id="khach-hang" className="bg-surface-editorial py-12 sm:py-14">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6">
        <div data-reveal="" className="text-center">
          <h2 className="text-heading-section font-extrabold uppercase text-brand-accent-dark">
            {data.title}
          </h2>
          <div aria-hidden="true" className="mx-auto mt-3 h-0.5 w-16 bg-brand-accent" />
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-6 lg:flex-nowrap lg:justify-between">
          {data.items.map((logo) => (
            <div key={logo.id} className="group flex shrink-0 items-center justify-center">
              <Image
                src={logo.image}
                alt={logo.name}
                width={165}
                height={64}
                className="fx-icon h-14 w-auto max-w-[165px] object-contain sm:h-16"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
