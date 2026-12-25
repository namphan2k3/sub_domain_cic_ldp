import Image from "next/image";
import type { AllplanLocaleData } from "@/features/landing/schema";
import { YoutubePlayerCard } from "@/components/shared/youtube-player-card";

export function TechnicalSections({ blocks }: { blocks: AllplanLocaleData["technicalBlocks"] }) {
  return (
    <div className="overflow-x-hidden">
      {blocks.map((block, idx) => {
        // Matches Allplan.html: Row 0 Media Left, Row 1 Media Right, Row 2 Media Left, Row 3 Media Right, Row 4 Media Left
        const mediaOnLeft = idx % 2 === 0;
        const bgClass = idx % 2 === 0 ? "bg-white" : "bg-surface-editorial";
        const isBeam = block.id === "sec-976";
        const alignClass = isBeam ? "items-center" : "items-start";
        const colsClass = mediaOnLeft
          ? "lg:grid-cols-[0.88fr_1.12fr]"
          : "lg:grid-cols-[1.12fr_0.88fr]";
        return (
          <section key={block.id} id={block.id} className={`${bgClass} py-10 sm:py-12`}>
            <div
              className={`mx-auto grid max-w-[1180px] grid-cols-1 ${alignClass} gap-8 px-4 sm:px-6 ${colsClass} lg:gap-12`}
            >
              <div
                data-reveal={mediaOnLeft ? "left" : "right"}
                className={mediaOnLeft ? "lg:order-1" : "lg:order-2"}
              >
                {block.mediaType === "youtube" && block.videoId ? (
                  <YoutubePlayerCard
                    videoId={block.videoId}
                    thumbnailSrc={block.image}
                    title={block.imageAlt}
                  />
                ) : (
                  <div className="overflow-hidden rounded border border-line bg-white shadow-md">
                    <Image
                      src={block.image}
                      alt={block.imageAlt}
                      width={640}
                      height={400}
                      className="h-auto w-full object-cover"
                    />
                  </div>
                )}
              </div>

              <div
                data-reveal={mediaOnLeft ? "right" : "left"}
                className={`space-y-3 ${mediaOnLeft ? "lg:order-2" : "lg:order-1"}`}
              >
                <h2 className="text-[20px] font-bold text-brand-navy sm:text-[22px]">{block.title}</h2>
                {block.bullets.length > 0 && (
                  <ul
                    className={`space-y-0.5 text-justify text-body-sub leading-[1.6] text-ink-body ${
                      isBeam ? "list-disc pl-5 marker:text-brand-navy" : "list-none pl-0"
                    }`}
                  >
                    {block.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
                {block.paragraphs.map((p) => (
                  <p key={p} className="text-justify text-body-sub leading-[1.6] text-ink-body">
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
