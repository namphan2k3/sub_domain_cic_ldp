import Image from "next/image";

export interface ClientLogo {
  id: string;
  name: string;
  image: string;
}

export function ClientMarquee({ logos }: { logos: ClientLogo[] }) {
  return (
    <div className="marquee-wrapper marquee-mask relative overflow-hidden py-4">
      <div className="marquee-track flex items-center">
        {[0, 1].map((half) => (
          <div
            key={half}
            aria-hidden={half === 1 ? true : undefined}
            className="flex shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14"
          >
            {logos.map((logo) => (
              <div
                key={`${half}-${logo.id}`}
                className="flex h-20 w-36 shrink-0 items-center justify-center transition-transform duration-300 hover:scale-110"
              >
                <Image
                  src={logo.image}
                  alt={logo.name}
                  width={140}
                  height={72}
                  loading="eager"
                  decoding="async"
                  className="max-h-16 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
