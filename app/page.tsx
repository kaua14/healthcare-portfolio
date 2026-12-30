import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function Home() {
  const [requestHeaders, cookieStore] = await Promise.all([headers(), cookies()]);
  const savedLocale = cookieStore.get("portfolio-locale")?.value;
  const languages = requestHeaders.get("accept-language")?.split(",") ?? [];
  const preferred = languages.some((language) => language.trim().toLowerCase().startsWith("pt"))
    ? "pt-BR"
    : "en";
  const locale = savedLocale === "pt-BR" || savedLocale === "en" ? savedLocale : preferred;

  redirect(`/${locale}`);
}
