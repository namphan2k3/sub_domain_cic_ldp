import type { CubicostLocaleData } from "@/features/landing/schema";
import { ClientMarquee } from "@/components/shared/client-marquee";

export function ClientsSection({ data }: { data: CubicostLocaleData["clients"] }) {
  return (
    <section id="khach-hang" className="bg-white py-12 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div data-reveal="" className="text-center">
          <h2 className="text-heading-section font-extrabold uppercase text-brand-accent-dark">
            {data.title}
          </h2>
          <div aria-hidden="true" className="mx-auto mt-2.5 h-[2px] w-20 bg-brand-accent" />
        </div>
        <div className="mt-8">
          <ClientMarquee logos={data.items} />
        </div>
      </div>
    </section>
  );
}
