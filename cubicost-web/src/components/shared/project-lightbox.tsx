"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { X } from "lucide-react";

export interface LightboxProject {
  id: string;
  title: string;
  image: string;
  subtitle?: string;
  tags?: string[];
}

interface ProjectLightboxProps {
  project: LightboxProject | null;
  onClose: () => void;
}

export function ProjectLightbox({ project, onClose }: ProjectLightboxProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-brand-navy/70 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="fx-drop relative w-full max-w-3xl overflow-hidden rounded-3xl border border-line-warm bg-white shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close preview"
          className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-brand-navy shadow-md hover:bg-brand-primary-soft hover:text-brand-accent"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="relative aspect-[16/10] w-full bg-surface-soft">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover"
          />
        </div>

        <div className="p-5 sm:p-6">
          <h3 className="text-heading-card font-bold text-brand-navy">{project.title}</h3>
          {project.subtitle && (
            <p className="mt-1.5 text-body-sub text-ink-body">{project.subtitle}</p>
          )}
          {project.tags && project.tags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-brand-primary-border bg-brand-primary-soft px-3 py-0.5 text-caption-min font-bold text-brand-accent-dark"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
