"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Glass from "./Glass";
import type { Locale } from "./content";
import { projectSlugs } from "./projects/nip-response/routes";

export default function LanguageSwitcher({ locale }: { locale: Locale }) {
  const nextLocale = locale === "pt-BR" ? "en" : "pt-BR";
  const label = locale === "pt-BR" ? "English" : "Português";
  const pathname = usePathname();
  const pathSegments = pathname.split("/").filter(Boolean).slice(1);
  const currentProjectSlug = projectSlugs[locale];
  const isNipProject = pathSegments.length === currentProjectSlug.length
    && pathSegments.every((segment, index) => segment === currentProjectSlug[index]);
  const nextPath = isNipProject
    ? `/${nextLocale}/${projectSlugs[nextLocale].join("/")}`
    : `/${nextLocale}${pathSegments.length ? `/${pathSegments.join("/")}` : ""}`;

  function rememberLanguage() {
    document.cookie = `portfolio-locale=${nextLocale}; Path=/; Max-Age=31536000; SameSite=Lax`;
  }

  return (
    <Glass as="div" className="language-switcher">
      <Link
        href={nextPath}
        lang={nextLocale}
        hrefLang={nextLocale}
        aria-label={`Change language to ${label}`}
        onClick={rememberLanguage}
      >
        {label}
      </Link>
    </Glass>
  );
}
