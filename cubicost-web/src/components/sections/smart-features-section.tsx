import Image from "next/image";
import type { CubicostLocaleData } from "@/features/landing/schema";
import { DeviceFrame } from "@/components/shared/device-frame";
import { YoutubePlayerCard } from "@/components/shared/youtube-player-card";
import { RichText } from "@/components/shared/rich-text";

export function SmartFeaturesSection({ data }: { data: CubicostLocaleData["smartFeatures"] }) {
  const [finishBlock, explainBlock] = data.blocks;
  return (
    <section className="relative overflow-hidden bg-white py-14 sm:py-16">
      <Image
        src="/images/section2-bg.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center opacity-40"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-brand-primary/15" />

      <div className="relative mx-auto max-w-[1160px] space-y-14 px-4 sm:px-6">
        {finishBlock && (
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div data-reveal="left">
              <DeviceFrame kind="imac" className="max-w-md">
                <Image
                  src={finishBlock.image}
                  alt={finishBlock.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 440px"
                  className="object-cover"
                />
              </DeviceFrame>
            </div>
            <div data-reveal="right" className="space-y-3">
              <h3 className="text-center text-heading-card font-bold text-brand-navy">{finishBlock.title}</h3>
              {finishBlock.paragraphs.map((p) => (
                <p key={p} className="text-justify text-body-sub leading-[1.6] text-ink-heading"><RichText text={p} /></p>
              ))}
            </div>
          </div>
        )}

        {explainBlock && (
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div data-reveal="left" className="space-y-3">
              <h3 className="text-center text-heading-card font-bold text-brand-navy">{explainBlock.title}</h3>
              {explainBlock.paragraphs.map((p) => (
                <p key={p} className="text-justify text-body-sub leading-[1.6] text-ink-heading"><RichText text={p} /></p>
              ))}
            </div>
            <div data-reveal="right">
              <DeviceFrame kind="tablet" className="max-w-lg">
                <YoutubePlayerCard
                  videoId={explainBlock.videoId ?? "qJ2ddbvUnVk"}
                  thumbnailSrc={explainBlock.image}
                  title={explainBlock.imageAlt}
                  className="h-full w-full"
                />
              </DeviceFrame>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
