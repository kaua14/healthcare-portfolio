"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Glass from "./Glass";
import type { Locale } from "./content";
import { projectSlugs as nipProjectSlugs } from "../projects/nip-response/routes";
import { projectSlugs as contractProjectSlugs } from "../projects/contract-automation/routes";

export default function LanguageSwitcher({ locale }: { locale: Locale }) {
  const nextLocale = locale === "pt-BR" ? "en" : "pt-BR";
  const label = locale === "pt-BR" ? "English" : "Português";
  const pathname = usePathname();
  const pathSegments = pathname.split("/").filter(Boolean).slice(1);
  const localizedProjects = [nipProjectSlugs, contractProjectSlugs];
  const currentProject = localizedProjects.find((slugs) =>
    pathSegments.length === slugs[locale].length
      && pathSegments.every((segment, index) => segment === slugs[locale][index]),
  );
  const nextPath = currentProject
    ? `/${nextLocale}/${currentProject[nextLocale].join("/")}`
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
        aria-label={locale === "pt-BR" ? `Mudar o idioma do site para ${label}` : `Change site language to ${label}`}
        onClick={rememberLanguage}
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.3 2.4 3.4 5.4 3.4 9s-1.1 6.6-3.4 9c-2.3-2.4-3.4-5.4-3.4-9S9.7 5.4 12 3Z" />
        </svg>
        <span>{label}</span>
        <span className="language-switcher-indicator" aria-hidden="true">↔</span>
      </Link>
    </Glass>
  );
}
