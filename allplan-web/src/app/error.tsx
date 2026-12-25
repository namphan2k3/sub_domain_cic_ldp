"use client";

import { getUiText } from "@/lib/i18n";

export default function GlobalErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = getUiText("vi");
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center bg-surface-soft px-4 text-center">
      <h1 className="text-heading-section font-extrabold text-brand-navy">{t.errorTitle}</h1>
      <p className="mt-3 max-w-md text-body-std text-ink-body">{t.errorDesc}</p>
      <button
        type="button"
        onClick={() => reset()}
        className="btn-md cic-gradient-btn fx-btn mt-6 text-white"
      >
        {t.retry}
      </button>
    </main>
  );
}
