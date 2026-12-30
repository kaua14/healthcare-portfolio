import { notFound } from "next/navigation";
import ProjectStoryPage from "../../projects/nip-response/ProjectStoryPage";
import { projectSlugs as nipProjectSlugs } from "../../projects/nip-response/routes";
import ContractAutomationPage from "../../projects/contract-automation/ContractAutomationPage";
import { projectSlugs as contractProjectSlugs } from "../../projects/contract-automation/routes";
import NetworkExpansionPage from "../../projects/network-expansion/NetworkExpansionPage";
import { projectSlugs as networkProjectSlugs } from "../../projects/network-expansion/routes";
import type { Locale } from "../../global/content";

export default async function LocalizedProjectPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string[] }>;
}) {
  const { locale, slug } = await params;

  if (locale !== "en" && locale !== "pt-BR") notFound();

  const matches = (expectedSlug: string[]) => slug.length === expectedSlug.length
    && slug.every((part, index) => part === expectedSlug[index]);

  if (matches(nipProjectSlugs[locale])) return <ProjectStoryPage locale={locale} />;
  if (matches(contractProjectSlugs[locale])) return <ContractAutomationPage locale={locale} />;
  if (matches(networkProjectSlugs[locale])) return <NetworkExpansionPage locale={locale} />;

  notFound();
}
