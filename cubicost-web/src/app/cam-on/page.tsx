import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, PhoneCall } from "lucide-react";
import { getLocalizedSiteMeta } from "@/features/settings/service";

export const metadata: Metadata = {
  title: "Cảm ơn bạn đã đăng ký",
  robots: { index: false, follow: false },
};

export default async function ThankYouPage() {
  const meta = await getLocalizedSiteMeta("vi");
  return (
    <main className="flex min-h-[80vh] flex-col items-center justify-center bg-surface-warm px-4 py-16 text-center">
      <div className="fx-hero-in w-full max-w-xl rounded-3xl border border-line-warm bg-white p-8 shadow-card sm:p-10">
        <span className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-brand-primary-soft text-brand-accent ring-4 ring-brand-primary-ring">
          <CheckCircle2 className="h-9 w-9" />
        </span>
        <h1 className="mt-5 text-heading-section font-extrabold text-brand-navy">
          {"Cảm ơn bạn đã đăng ký!"}
        </h1>
        <p className="mt-3 text-body-std text-ink-body">
          {"CIC đã tiếp nhận thông tin của bạn. Chuyên viên phụ trách sẽ liên hệ tư vấn trong thời gian sớm nhất."}
        </p>
        <div className="mt-6 rounded-2xl border border-brand-primary-border bg-brand-primary-light p-4 text-body-sub text-brand-navy">
          <p className="inline-flex items-center gap-2 font-bold">
            <PhoneCall className="h-4 w-4 text-brand-accent" />
            <span>{meta.contact.consultantName}</span>
          </p>
          <p className="mt-1">
            <a href={meta.contact.hotlineHref} className="cic-footer-link font-bold text-brand-accent-dark">
              {meta.contact.hotline}
            </a>{" "}
            |{" "}
            <a href={meta.contact.hotlineSouthHref} className="cic-footer-link font-bold text-brand-accent-dark">
              {meta.contact.hotlineSouth}
            </a>
          </p>
        </div>
        <Link href={"/"} className="btn-md cic-gradient-btn fx-btn fx-shine mt-7 text-white">
          {"Quay lại trang chủ"}
        </Link>
      </div>
    </main>
  );
}
