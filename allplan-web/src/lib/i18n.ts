import type { Locale } from "@/lib/types";

export const uiDict = {
  vi: {
    skipToContent: "Đến nội dung chính",
    phaseBadge: "Giai đoạn 0–1 Hoàn tất • Kiến trúc 3 lớp sẵn sàng",
    stackHeading: "Nền tảng kỹ thuật & Design System",
    paletteHeading: "Bảng màu & Hiệu ứng EnjiCAD × CIC",
    contactHeading: "Thông tin liên hệ đồng bộ CIC",
    hqLabel: "Trụ sở Hà Nội",
    hcmLabel: "Chi nhánh TP.HCM",
    hotlineNorth: "Hotline miền Bắc",
    hotlineSouth: "Hotline miền Nam",
    consultantLabel: "Chuyên viên phụ trách",
    previewCta: "Kiểm tra hiệu ứng nút CTA",
    previewSecondary: "Xem bản Tiếng Anh",
    backHome: "Về trang chủ",
    notFoundTitle: "Không tìm thấy trang",
    notFoundDesc: "Đường dẫn bạn truy cập không tồn tại hoặc đã được di chuyển.",
    errorTitle: "Đã xảy ra lỗi",
    errorDesc: "Hệ thống gặp sự cố tạm thời. Vui lòng thử lại sau.",
    retry: "Thử lại",
  },
  en: {
    skipToContent: "Skip to main content",
    phaseBadge: "Phase 0–1 Ready • 3-Layer Architecture",
    stackHeading: "Tech Stack & Design System",
    paletteHeading: "EnjiCAD × CIC Color & Motion System",
    contactHeading: "Unified CIC Contact Directory",
    hqLabel: "Hanoi Headquarters",
    hcmLabel: "Ho Chi Minh City Branch",
    hotlineNorth: "North Hotline",
    hotlineSouth: "South Hotline",
    consultantLabel: "Consultant",
    previewCta: "Preview CTA Button Effect",
    previewSecondary: "Switch to Vietnamese",
    backHome: "Back to home",
    notFoundTitle: "Page not found",
    notFoundDesc: "The page you are looking for does not exist or has been moved.",
    errorTitle: "Something went wrong",
    errorDesc: "An unexpected error occurred. Please try again shortly.",
    retry: "Try again",
  },
} as const;

export function getUiText(locale: Locale) {
  return uiDict[locale];
}

export function pickLocalized(
  locale: Locale,
  viValue: string | null | undefined,
  enValue: string | null | undefined,
): string {
  if (locale === "en" && enValue && enValue.trim().length > 0) {
    return enValue;
  }
  return viValue ?? enValue ?? "";
}

export function localePrefix(locale: Locale): string {
  return locale === "en" ? "/en" : "";
}
