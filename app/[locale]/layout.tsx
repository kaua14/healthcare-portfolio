import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { content } from "../global/content";
import { cookies, headers } from "next/headers";
import SiteLayout from "../global/SiteLayout";

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ locale: "pt-BR" }, { locale: "en" }];
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "pt-BR" && locale !== "en") notFound();
  return {
    title: content[locale].title,
    alternates: {
      languages: { "pt-BR": "/pt-BR", en: "/en" },
    },
  };
}

export default async function LocaleLayout({ children, params }: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale !== "pt-BR" && locale !== "en") notFound();
  const [requestHeaders, cookieStore] = await Promise.all([headers(), cookies()]);
  const savedLocale = cookieStore.get("portfolio-locale")?.value;
  const preferences = requestHeaders.get("accept-language")?.split(",") ?? [];
  const preferredLocale = preferences.some((item) => item.trim().toLowerCase().startsWith("pt")) ? "pt-BR" : "en";

  if (!savedLocale && locale !== preferredLocale) {
    const { redirect } = await import("next/navigation");
    redirect(`/${preferredLocale}`);
  }

  return <SiteLayout locale={locale}>{children}</SiteLayout>;
}
