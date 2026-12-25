import Link from "next/link";
import { getUiText } from "@/lib/i18n";

export default function NotFoundPage() {
  const t = getUiText("vi");
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center bg-surface-soft px-4 text-center">
      <p className="text-caption-pill font-bold uppercase tracking-widest text-brand-accent">404</p>
      <h1 className="mt-2 text-heading-section font-extrabold text-brand-navy">
        {t.notFoundTitle}
      </h1>
      <p className="mt-3 max-w-md text-body-std text-ink-body">{t.notFoundDesc}</p>
      <Link href="/" className="btn-md cic-gradient-btn fx-btn mt-6 text-white">
        {t.backHome}
      </Link>
    </main>
  );
}
