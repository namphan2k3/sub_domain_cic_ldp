"use client";

import React, { useEffect } from "react";
import { X } from "lucide-react";
import type { LeadNeedType } from "@/features/leads/schema";
import type { Locale } from "@/lib/types";
import { LeadForm } from "./lead-form";
import { RichText } from "./rich-text";

interface LeadModalProps {
  open: boolean;
  onClose: () => void;
  locale: Locale;
  title: string;
  subtitle: string;
  submitLabel: string;
  needType: LeadNeedType;
}

export function LeadModal({
  open,
  onClose,
  locale,
  title,
  subtitle,
  submitLabel,
  needType,
}: LeadModalProps) {
  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title.replace(/\n/g, " ")}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-brand-navy/60 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="fx-drop relative max-h-[90vh] w-full max-w-[480px] overflow-y-auto rounded-[28px] border border-ink-heading/30 bg-white shadow-2xl"
      >
        <div className="relative bg-gradient-to-r from-brand-accent via-brand-primary to-brand-amber px-10 py-5 text-white">
          <h3 className="text-center text-title-card font-bold leading-snug">
            <RichText text={title} />
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute right-4 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-white transition hover:bg-white/30"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="px-7 pb-7 pt-5">
          <p className="mb-4 text-center text-body-sub leading-[1.5] text-ink-heading">
            <RichText text={subtitle} />
          </p>
          <LeadForm
            locale={locale}
            needType={needType}
            submitLabel={submitLabel}
            onSuccess={onClose}
          />
        </div>
      </div>
    </div>
  );
}
