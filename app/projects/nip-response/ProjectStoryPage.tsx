import NipCaseStudy from "./NipCaseStudy";
import type { Locale } from "../../global/content";
import { nipContent } from "./content";

export default function ProjectStoryPage({ locale }: { locale: Locale }) {
  return (
    <main className="project-story-page">
      <a className="back-to-projects" href={locale === "en" ? "/en#projects" : "/pt-BR#projects"}>
        {locale === "en" ? "← Back to projects" : "← Voltar aos projetos"}
      </a>
      <NipCaseStudy story={nipContent[locale].projectStory} locale={locale} />
    </main>
  );
}
