import { notFound } from "next/navigation";
import ProjectStoryPage from "../../projects/nip-response/ProjectStoryPage";
import { projectSlugs } from "../../projects/nip-response/routes";
import type { Locale } from "../../content";

export default async function LocalizedProjectPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string[] }>;
}) {
  const { locale, slug } = await params;

  if (locale !== "en" && locale !== "pt-BR") notFound();

  const expectedSlug = projectSlugs[locale];
  const isExpectedProject = slug.length === expectedSlug.length
    && slug.every((part, index) => part === expectedSlug[index]);

  if (!isExpectedProject) notFound();

  return <ProjectStoryPage locale={locale} />;
}
