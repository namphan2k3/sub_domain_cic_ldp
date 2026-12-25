import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getLocalizedSiteMeta } from "@/features/settings/service";
import { getLandingData } from "@/features/landing/service";
import { LandingView } from "@/components/landing/landing-view";

export async function generateMetadata(): Promise<Metadata> {
  const meta = await getLocalizedSiteMeta("vi");
  return {
    title: { absolute: meta.seoTitle },
    description: meta.seoDescription,
    alternates: { canonical: `${siteConfig.url}/`, languages: { vi: `${siteConfig.url}/`, en: `${siteConfig.url}/en` } },
  };
}

export default async function HomePage() {
  const [meta, data] = await Promise.all([getLocalizedSiteMeta("vi"), getLandingData("vi")]);
  return <LandingView locale="vi" meta={meta} data={data} />;
}
