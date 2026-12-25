"use client";

import React, { useId, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import type { LeadNeedType } from "@/features/leads/schema";
import type { Locale } from "@/lib/types";

interface LeadFormProps {
  locale: Locale;
  needType: LeadNeedType;
  submitLabel: string;
  sourcePage?: string;
  compact?: boolean;
  onSuccess?: () => void;
}

const LABELS = {
  vi: {
    fullName: "Họ và tên",
    email: "Nhập Email",
    phone: "Nhập Số điện thoại",
    company: "Công ty / Đơn vị công tác",
    address: "Địa chỉ",
    submitting: "Đang gửi...",
    invalidPhone: "Vui lòng nhập số điện thoại hợp lệ (9–12 chữ số).",
    genericError: "Không thể gửi thông tin lúc này. Vui lòng thử lại sau.",
  },
  en: {
    fullName: "Full name",
    email: "Email address",
    phone: "Phone number",
    company: "Company / Organization",
    address: "Address",
    submitting: "Submitting...",
    invalidPhone: "Please enter a valid phone number (9–12 digits).",
    genericError: "Unable to submit right now. Please try again shortly.",
  },
} as const;

export function LeadForm({
  locale,
  needType,
  submitLabel,
  sourcePage,
  compact = false,
  onSuccess,
}: LeadFormProps) {
  const router = useRouter();
  const idPrefix = useId();
  const t = LABELS[locale];
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [address, setAddress] = useState("");
  const [website, setWebsite] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    if (!/^[0-9+\s.-]{9,15}$/.test(phone.trim())) {
      setErrorMsg(t.invalidPhone);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          company: company.trim() || null,
          address: address.trim() || null,
          needType,
          message: null,
          locale,
          sourcePage: sourcePage ?? (locale === "en" ? "/en" : "/"),
          website,
        }),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!res.ok || !data?.ok) {
        setErrorMsg(data?.error || t.genericError);
        setLoading(false);
        return;
      }
      onSuccess?.();
      router.push(locale === "en" ? "/en/thank-you" : "/cam-on");
    } catch {
      setErrorMsg(t.genericError);
      setLoading(false);
    }
  }

  const inputCls = compact
    ? "w-full rounded border border-line-input bg-white px-3 py-1.5 text-body-sub text-ink-heading placeholder:text-ink-subtle focus:border-brand-primary focus:ring-1 focus:ring-brand-primary-ring"
    : "w-full rounded-lg border border-line-input bg-white px-3.5 py-2.5 text-body-sub text-ink-heading placeholder:text-ink-subtle focus:border-brand-primary focus:ring-2 focus:ring-brand-primary-ring";

  return (
    <form onSubmit={handleSubmit} className={compact ? "space-y-2.5" : "space-y-3"} noValidate>
      <input
        type="text"
        name="website"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      {compact ? (
        <>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <input
              id={`${idPrefix}-fullName`}
              name="name"
              type="text"
              autoComplete="name"
              required
              minLength={2}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder={t.fullName}
              aria-label={t.fullName}
              className={inputCls}
            />
            <input
              id={`${idPrefix}-phone`}
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder={t.phone}
              aria-label={t.phone}
              className={inputCls}
            />
          </div>

          <input
            id={`${idPrefix}-email`}
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t.email}
            aria-label={t.email}
            className={inputCls}
          />
        </>
      ) : (
        <>
          <input
            id={`${idPrefix}-fullName`}
            name="name"
            type="text"
            autoComplete="name"
            required
            minLength={2}
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder={t.fullName}
            aria-label={t.fullName}
            className={inputCls}
          />

          <input
            id={`${idPrefix}-email`}
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t.email}
            aria-label={t.email}
            className={inputCls}
          />

          <input
            id={`${idPrefix}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={t.phone}
            aria-label={t.phone}
            className={inputCls}
          />
        </>
      )}

      <input
        id={`${idPrefix}-company`}
        name="company"
        type="text"
        autoComplete="organization"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        placeholder={t.company}
        aria-label={t.company}
        className={inputCls}
      />

      <input
        id={`${idPrefix}-address`}
        name="address"
        type="text"
        autoComplete="street-address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        placeholder={t.address}
        aria-label={t.address}
        className={inputCls}
      />

      {errorMsg && (
        <div
          role="alert"
          className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-caption-min font-bold text-rose-700"
        >
          {errorMsg}
        </div>
      )}

      <div className={compact ? "pt-1" : "pt-2 text-center"}>
        <button
          type="submit"
          disabled={loading}
          className={`cic-gradient-btn fx-btn fx-shine inline-flex items-center justify-center font-bold text-white disabled:opacity-70 ${
            compact
              ? "rounded-md px-7 py-2 text-caption-pill uppercase"
              : "rounded-xl px-12 py-2.5 text-body-sub"
          }`}
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              {t.submitting}
            </>
          ) : (
            submitLabel
          )}
        </button>
      </div>
    </form>
  );
}
