import Image from "next/image";
import type { CubicostLocaleData } from "@/features/landing/schema";
import { DeviceFrame } from "@/components/shared/device-frame";
import { YoutubePlayerCard } from "@/components/shared/youtube-player-card";
import { revealDelay } from "@/lib/motion";
import { RichText } from "@/components/shared/rich-text";

export function VerificationMoreSection({ data }: { data: CubicostLocaleData["verificationAndMore"] }) {
  const [checkBlock, reportBlock] = data.blocks;
  return (
    <section className="overflow-x-hidden bg-surface-editorial py-14 sm:py-16">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <h2 data-reveal="" className="text-center text-heading-section font-extrabold uppercase text-brand-accent-dark">
          {data.moreTitle}
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-0 lg:divide-x lg:divide-line">
          {checkBlock && (
            <div data-reveal="left" className="space-y-4 lg:pr-10">
              <h3 className="text-center text-heading-card font-bold text-brand-accent-dark">
                {checkBlock.title}
              </h3>
              <DeviceFrame kind="monitor">
                <YoutubePlayerCard
                  videoId={checkBlock.videoId ?? "FZ9OSKfW3TY"}
                  thumbnailSrc={checkBlock.image}
                  title={checkBlock.imageAlt}
                  className="h-full w-full"
                />
              </DeviceFrame>
              <p className="text-justify text-body-sub leading-[1.6] text-ink-body"><RichText text={checkBlock.paragraphs[0]} /></p>
            </div>
          )}

          {reportBlock && (
            <div data-reveal="right" className="space-y-4 lg:pl-10">
              <h3 className="text-center text-heading-card font-bold text-brand-accent-dark">
                {reportBlock.title}
              </h3>
              <DeviceFrame kind="laptop">
                <Image
                  src={reportBlock.image}
                  alt={reportBlock.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 460px"
                  className="object-contain bg-white"
                />
              </DeviceFrame>
              <p className="text-justify text-body-sub leading-[1.6] text-ink-body"><RichText text={reportBlock.paragraphs[0]} /></p>
            </div>
          )}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {data.moreCards.map((card, idx) => (
            <div
              key={card.id}
              data-reveal=""
              style={revealDelay(idx * 100)}
              className="fx-lift rounded-3xl bg-white p-7 shadow-sm"
            >
              <h3 className="text-center text-heading-card font-bold text-brand-accent-dark">
                {card.title}
              </h3>
              <div className="relative mt-5 aspect-[16/10] w-full overflow-hidden rounded-xl">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 480px"
                  className="object-contain"
                />
              </div>
              <p className="mt-5 text-justify text-body-sub leading-[1.6] text-ink-body"><RichText text={card.description} /></p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
