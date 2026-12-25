import Image from "next/image";
import type { CubicostLocaleData } from "@/features/landing/schema";
import { DeviceFrame } from "@/components/shared/device-frame";
import { YoutubePlayerCard } from "@/components/shared/youtube-player-card";
import { RichText } from "@/components/shared/rich-text";

export function AdvantagesSection({ data }: { data: CubicostLocaleData["advantages"] }) {
  const [inputBlock, recogBlock] = data.blocks;
  return (
    <section id="uu-diem" className="overflow-x-hidden bg-surface-editorial py-14 sm:py-16">
      <div className="mx-auto max-w-[1160px] space-y-14 px-4 sm:px-6">
        <div data-reveal="" className="text-center">
          <h2 className="text-heading-section font-extrabold uppercase text-brand-accent-dark">
            {data.title}
          </h2>
          <div aria-hidden="true" className="mx-auto mt-2.5 h-[2px] w-20 bg-brand-accent" />
        </div>

        {inputBlock && (
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div data-reveal="left" className="flex justify-center">
              <Image
                src={inputBlock.image}
                alt={inputBlock.imageAlt}
                width={540}
                height={340}
                className="fx-lift h-auto w-full max-w-md object-contain"
              />
            </div>
            <div data-reveal="right" className="space-y-3">
              <h3 className="text-center text-heading-card font-bold text-brand-accent-dark">{inputBlock.title}</h3>
              {inputBlock.paragraphs.map((p) => (
                <p key={p} className="text-justify text-body-sub leading-[1.6] text-ink-body"><RichText text={p} /></p>
              ))}
            </div>
          </div>
        )}

        {recogBlock && (
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div data-reveal="left" className="space-y-3">
              <h3 className="text-center text-heading-card font-bold text-brand-accent-dark">{recogBlock.title}</h3>
              {recogBlock.paragraphs.map((p) => (
                <p key={p} className="text-justify text-body-sub leading-[1.6] text-ink-body"><RichText text={p} /></p>
              ))}
            </div>
            <div data-reveal="right">
              <DeviceFrame kind="laptop">
                <YoutubePlayerCard
                  videoId={recogBlock.videoId ?? "XBtTcHyTB7k"}
                  thumbnailSrc={recogBlock.image}
                  title={recogBlock.imageAlt}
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
