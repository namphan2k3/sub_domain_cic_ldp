import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { siteConfig } from "@/config/site";
import "./globals.css";

const openSans = localFont({
  src: "./fonts/OpenSans-Variable.ttf",
  weight: "400 700",
  style: "normal",
  variable: "--font-open-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.seo.title,
    template: `%s | ${siteConfig.seo.title}`,
  },
  description: siteConfig.seo.description,
  keywords: [...siteConfig.seo.keywords],
  icons: { icon: siteConfig.seo.favicon, shortcut: siteConfig.seo.favicon },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: "vi_VN",
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    url: siteConfig.url,
    images: [{ url: `${siteConfig.url}${siteConfig.seo.ogImage}`, alt: siteConfig.seo.title }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    images: [`${siteConfig.url}${siteConfig.seo.ogImage}`],
  },
};

export const viewport: Viewport = {
  themeColor: "#FB5114",
};

const fxBootstrapScript = `(function(){try{var d=document.documentElement;if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;if(new URLSearchParams(window.location.search).get('preview')==='1')return;d.classList.add('fx-on');setTimeout(function(){if(!window.__cicFx)d.classList.remove('fx-on');},3500);}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={openSans.variable}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: fxBootstrapScript }} />
      </head>
      <body className="font-sans text-ink-heading antialiased bg-surface-soft">
        <a
          href="#main-content"
          className="absolute left-4 -top-[70px] z-[100] rounded-lg bg-brand-primary px-5 py-3 text-white focus:top-2"
        >
          Đến nội dung chính
        </a>
        {children}
      </body>
    </html>
  );
}
