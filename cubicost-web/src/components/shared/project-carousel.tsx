"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface CarouselProjectItem {
  id: string;
  title: string;
  image: string;
  subtitle?: string;
  subtitleSecondary?: string;
}

interface ProjectCarouselProps {
  items: CarouselProjectItem[];
  onSelect: (item: CarouselProjectItem) => void;
}

function usePerView(): number {
  const [perView, setPerView] = useState(3);

  useEffect(() => {
    const mqLg = window.matchMedia("(min-width: 1024px)");
    const mqSm = window.matchMedia("(min-width: 640px)");
    const update = () => setPerView(mqLg.matches ? 3 : mqSm.matches ? 2 : 1);
    update();
    mqLg.addEventListener("change", update);
    mqSm.addEventListener("change", update);
    return () => {
      mqLg.removeEventListener("change", update);
      mqSm.removeEventListener("change", update);
    };
  }, []);

  return perView;
}

export function ProjectCarousel({ items, onSelect }: ProjectCarouselProps) {
  const perView = usePerView();
  const [index, setIndex] = useState(0);
  const maxIndex = Math.max(0, items.length - perView);
  const safeIndex = Math.min(index, maxIndex);

  const prev = () => setIndex((i) => (i <= 0 ? maxIndex : Math.min(i, maxIndex) - 1));
  const next = () => setIndex((i) => (i >= maxIndex ? 0 : Math.min(i, maxIndex) + 1));

  return (
    <div className={items.length > perView ? "relative px-12 sm:px-14" : "relative"}>
      <div className="overflow-hidden">
        <div
          className="flex items-start transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
          style={{ transform: `translate3d(-${(safeIndex * 100) / perView}%, 0, 0)` }}
        >
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item)}
              style={{ width: `${100 / perView}%` }}
              className="group shrink-0 text-center focus:outline-none"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-surface-soft">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  loading="eager"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="px-3 pb-2">
                <h3 className="mt-3 text-body-std font-bold text-brand-navy transition-colors group-hover:text-brand-accent-dark">
                  {item.title}
                </h3>
                {item.subtitle && (
                  <p className="mt-1 text-caption-min font-bold text-brand-accent">{item.subtitle}</p>
                )}
                {item.subtitleSecondary && (
                  <p className="mt-0.5 text-caption-min text-ink-muted">{item.subtitleSecondary}</p>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {items.length > perView && (
        <>
          <button
            type="button"
            onClick={prev}
            aria-label="Previous projects"
            className="absolute left-0 top-[35%] z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white text-brand-navy shadow-md transition-colors duration-200 hover:border-brand-primary-border hover:bg-brand-primary-soft hover:text-brand-accent"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next projects"
            className="absolute right-0 top-[35%] z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white text-brand-navy shadow-md transition-colors duration-200 hover:border-brand-primary-border hover:bg-brand-primary-soft hover:text-brand-accent"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </>
      )}
    </div>
  );
}
