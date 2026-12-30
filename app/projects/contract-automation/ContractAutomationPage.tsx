import type { Locale } from "../../global/content";
import ContractWorkflowDemo from "./ContractWorkflowDemo";
import { contractContent } from "./content";

export default function ContractAutomationPage({ locale }: { locale: Locale }) {
  const copy = contractContent[locale];

  return (
    <main className="contract-page">
      <a className="contract-back" href={locale === "en" ? "/en#projects" : "/pt-BR#projects"}>
        {locale === "en" ? "← Back to projects" : "← Voltar aos projetos"}
      </a>
      <article className="contract-case-study">
        <header className="contract-heading">
          <div>
            <p className="contract-eyebrow">{copy.eyebrow}</p>
            <h1>{copy.title}</h1>
            <p className="contract-intro">{copy.intro}</p>
          </div>
          <div className="contract-cover" aria-hidden="true">
            <span>AGREEMENT</span>
            <i />
            <i />
            <i />
            <div><b /> <b /></div>
          </div>
        </header>

        <section className="contract-story" aria-label={locale === "en" ? "Workflow story" : "História do fluxo"}>
          {copy.storySteps.map(([title, description]) => (
            <article className="contract-story-card" key={title}>
              <h2>{title}</h2>
              <p>{description}</p>
            </article>
          ))}
        </section>

        <section className="contract-learning">
          <p className="contract-eyebrow">{locale === "en" ? "Product takeaway" : "Aprendizado de produto"}</p>
          <h2>{copy.learningTitle}</h2>
          <p>{copy.learning}</p>
          <a className="contract-source" href={copy.sourceHref} target="_blank" rel="noreferrer">
            {copy.sourceLabel}
          </a>
        </section>

        <ContractWorkflowDemo copy={copy} locale={locale} />
      </article>
    </main>
  );
}
