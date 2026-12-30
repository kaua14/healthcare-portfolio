"use client";

import Link from "next/link";
import Glass from "./Glass";
import type { Locale } from "./content";

export default function LanguageSwitcher({ locale }: { locale: Locale }) {
  const nextLocale = locale === "pt-BR" ? "en" : "pt-BR";
  const label = locale === "pt-BR" ? "English" : "Portuguese";

  function rememberLanguage() {
    document.cookie = `portfolio-locale=${nextLocale}; Path=/; Max-Age=31536000; SameSite=Lax`;
  }

  return (
    <Glass as="div" className="language-switcher">
      <Link
        href={nextLocale === "pt-BR" ? "/pt-BR" : "/en"}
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
