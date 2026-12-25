import Image from "next/image";
import { YoutubePlayerCard } from "@/components/shared/youtube-player-card";

export interface FeatureBlockItem {
  id: string;
  title: string;
  paragraphs: string[];
  mediaType: "youtube" | "image";
  videoId: string | null;
  image: string;
  imageAlt: string;
}

interface FeatureBlocksProps {
  blocks: FeatureBlockItem[];
  startReversed?: boolean;
}

export function FeatureBlocks({ blocks, startReversed = false }: FeatureBlocksProps) {
  return (
    <div className="space-y-14 sm:space-y-20">
      {blocks.map((block, idx) => {
        const reversed = (idx + (startReversed ? 1 : 0)) % 2 === 1;
        return (
          <div
            key={block.id}
            id={block.id}
            className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12"
          >
            <div data-reveal={reversed ? "right" : "left"} className={`space-y-4 ${reversed ? "lg:order-2" : ""}`}>
              <span className="inline-block h-1 w-12 rounded-full bg-gradient-to-r from-brand-accent to-brand-amber" />
              <h3 className="text-heading-section font-extrabold text-brand-navy">{block.title}</h3>
              {block.paragraphs.map((p) => (
                <p key={p} className="text-body-std text-ink-body">{p}</p>
              ))}
            </div>
            <div data-reveal={reversed ? "left" : "right"} className={reversed ? "lg:order-1" : ""}>
              {block.mediaType === "youtube" && block.videoId ? (
                <YoutubePlayerCard videoId={block.videoId} thumbnailSrc={block.image} title={block.imageAlt} />
              ) : (
                <div className="overflow-hidden rounded-2xl border border-line-warm bg-white p-2 shadow-card">
                  <Image src={block.image} alt={block.imageAlt} width={760} height={500} className="h-auto w-full rounded-xl object-contain" />
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
