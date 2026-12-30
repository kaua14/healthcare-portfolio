import type { Locale } from "../../global/content";
import NetworkExpansionDemo from "./NetworkExpansionDemo";
import { networkExpansionContent } from "./content";

export default function NetworkExpansionPage({ locale }: { locale: Locale }) {
  const copy = networkExpansionContent[locale];

  return (
    <main className="network-page">
      <a className="network-back" href={locale === "en" ? "/en#projects" : "/pt-BR#projects"}>
        {locale === "en" ? "← Back to projects" : "← Voltar aos projetos"}
      </a>
      <article className="network-case-study">
        <header className="network-case-heading">
          <div>
            <p className="network-eyebrow">{copy.eyebrow}</p>
            <h1>{copy.title}</h1>
            <p className="network-intro">{copy.intro}</p>
          </div>
          <div className="network-cover" aria-hidden="true">
            <div className="network-cover-top"><span>N</span><i /><i /><i /></div>
            <div className="network-cover-chart"><b /><b /><b /><b /><b /></div>
            <div className="network-cover-lines"><i /><i /><i /></div>
          </div>
        </header>

        <section className="network-story" aria-label={locale === "en" ? "Product story" : "História do produto"}>
          {copy.storySteps.map(([title, description]) => (
            <article className="network-story-card" key={title}>
              <h2>{title}</h2>
              <p>{description}</p>
            </article>
          ))}
        </section>

        <section className="network-how-it-works" aria-labelledby="network-how-title">
          <div className="network-how-heading">
            <p className="network-eyebrow">{locale === "en" ? "How the workflow works" : "Como funciona"}</p>
            <h2 id="network-how-title">{copy.workflowTitle}</h2>
            <p>{copy.workflowIntro}</p>
          </div>
          <ol className="network-how-steps">
            {copy.workflowSteps.map(([title, description], index) => (
              <li className="network-how-step" key={title}>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="network-learning">
          <p className="network-eyebrow">{locale === "en" ? "Business value hypothesis" : "Hipótese de valor para o negócio"}</p>
          <h2>{copy.learningTitle}</h2>
          <p>{copy.learning}</p>
          {locale === "en" && "sourceLabel" in copy && (
            <a className="network-source" href={copy.sourceHref} target="_blank" rel="noreferrer">
              {copy.sourceLabel}
            </a>
          )}
        </section>

        <NetworkExpansionDemo copy={copy} />
      </article>
    </main>
  );
}
