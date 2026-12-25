import Image from "next/image";
import type { BimLocaleData } from "@/features/landing/schema";
import { DeviceFrame } from "@/components/shared/device-frame";
import { YoutubePlayerCard } from "@/components/shared/youtube-player-card";

interface ServicesSectionProps {
  data: BimLocaleData["services"];
  onOpenModal: () => void;
}

export function ServicesSection({ data, onOpenModal }: ServicesSectionProps) {
  return (
    <section id="dich-vu" className="relative overflow-hidden bg-white py-14 sm:py-16">
      <Image
        src="/images/services-bg.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-right-bottom opacity-50 brightness-110"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-brand-primary/20" />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
        <div data-reveal="" className="text-center">
          <h2 className="text-heading-section font-extrabold uppercase text-brand-navy">
            {data.title}
          </h2>
          <div aria-hidden="true" className="mx-auto mt-3 h-0.5 w-16 bg-brand-navy/80" />
        </div>

        <div className="mt-10 space-y-6">
          {data.items.map((svc, idx) => {
            const mediaOnLeft = idx === 1;
            const isContainReport = svc.id === "svc-qto";
            return (
              <div
                key={svc.id}
                data-reveal=""
                className="fx-lift grid grid-cols-1 items-center gap-6 rounded-2xl bg-white/95 p-6 shadow-lg sm:p-8 lg:grid-cols-2 lg:gap-10"
              >
                <div className={mediaOnLeft ? "lg:order-1" : "lg:order-2"}>
                  {svc.mediaType === "youtube" && svc.videoId ? (
                    <DeviceFrame kind="monitor" frameSrc="/images/monitor-frame.png">
                      <YoutubePlayerCard
                        videoId={svc.videoId}
                        thumbnailSrc={svc.image}
                        title={svc.imageAlt}
                        className="h-full w-full"
                      />
                    </DeviceFrame>
                  ) : (
                    <DeviceFrame kind="laptop" frameSrc="/images/laptop-frame.png">
                      <Image
                        src={svc.image}
                        alt={svc.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 440px"
                        className={isContainReport ? "bg-white object-contain" : "object-cover"}
                      />
                    </DeviceFrame>
                  )}
                </div>

                <div className={`space-y-3 ${mediaOnLeft ? "lg:order-2" : "lg:order-1"}`}>
                  <h3 className="text-center text-heading-card font-bold text-brand-navy">
                    {svc.title}
                  </h3>
                  <ul className="list-disc space-y-1 pl-4 text-justify text-body-sub leading-[1.6] text-ink-body marker:text-brand-accent">
                    {svc.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        <div data-reveal="" className="mt-10 text-center">
          <button
            type="button"
            onClick={onOpenModal}
            className="cic-gradient-btn fx-btn fx-shine inline-flex min-w-[180px] items-center justify-center rounded-lg px-9 py-3 text-body-lead font-bold uppercase text-white shadow-lg"
          >
            {data.cta}
          </button>
        </div>
      </div>
    </section>
  );
}
