import { notFound } from "next/navigation";
import HomePage from "../home/HomePage";

export default async function LocalizedHome({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "en" && locale !== "pt-BR") notFound();

  return <HomePage locale={locale} />;
}
