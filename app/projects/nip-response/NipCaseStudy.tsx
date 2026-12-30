"use client";

import { useEffect, useState } from "react";
import type { Locale } from "../../global/content";
import type { nipContent } from "./content";

type Story = (typeof nipContent)[Locale]["projectStory"];

export default function NipCaseStudy({ story, locale }: { story: Story; locale: Locale }) {
  const [generated, setGenerated] = useState(false);
  const [codeVisible, setCodeVisible] = useState(false);
  const [visibleCharacters, setVisibleCharacters] = useState(0);
  const [generation, setGeneration] = useState(0);

  useEffect(() => {
    if (!generated || generation === 0) return;

    setVisibleCharacters(0);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisibleCharacters(story.draft.length);
      return;
    }

    const interval = window.setInterval(() => {
      setVisibleCharacters((current) => {
        const next = Math.min(current + 4, story.draft.length);
        if (next === story.draft.length) window.clearInterval(interval);
        return next;
      });
    }, 14);

    return () => window.clearInterval(interval);
  }, [generated, generation, story.draft]);

  const codeComments = locale === "en"
    ? [
        "# Input is assembled from the case record and verified evidence.",
        "# Keep member data out of logs and pass only what the task needs.",
        "# A trained reviewer validates facts, deadlines, and care actions.",
      ]
    : [
        "# A entrada reúne dados do caso e evidências verificadas.",
        "# Evite registrar dados pessoais em logs e envie só o necessário.",
        "# Uma pessoa confere fatos, prazos e providências assistenciais.",
      ];

  const codeLines = [
    "from agno.agent import Agent",
    "from agno.models.openai import OpenAIChat",
    "",
    codeComments[0],
    codeComments[1],
    "def build_nip_agent() -> Agent:",
    "    return Agent(",
    "        model=OpenAIChat(id=\"gpt-4o\"),",
    "        instructions=[",
    "            \"Draft a clear response for a Brazilian health-plan NIP.\",",
    "            \"Use only the supplied case facts and evidence.\",",
    "            \"Never invent appointments, protocols, or actions.\",",
    "            \"Flag missing evidence and require human review.\",",
    "            \"Do not submit the response to ANS.\",",
    "        ],",
    "        markdown=False,",
    "    )",
    "",
    "def draft_response(case: dict, evidence: list[dict]) -> str:",
    "    agent = build_nip_agent()",
    "    result = agent.run(",
    "        f\"Case: {case}\\nEvidence: {evidence}\\n\"",
    "        \"Return a factual draft and list unresolved checks.\"",
    "    )",
    `    ${codeComments[2]}`,
    "    return result.content",
  ];

  const highlightLine = (line: string) => {
    const tokenPattern = /#.*|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\b(?:from|import|def|return|class|True|False|None)\b|\b(?:Agent|OpenAIChat)\b|\b\d+\b|\b[a-zA-Z_][a-zA-Z0-9_]*\b|\s+|[^\s]/g;
    const parts = line.match(tokenPattern) ?? [];

    return parts.map((part, index) => {
      let tokenClass = "";
      if (part.startsWith("#")) tokenClass = "code-comment";
      else if (/^[\"']/.test(part)) tokenClass = "code-string";
      else if (/^(from|import|def|return|class|True|False|None)$/.test(part)) tokenClass = "code-keyword";
      else if (/^(Agent|OpenAIChat)$/.test(part)) tokenClass = "code-type";
      else if (/^\d+$/.test(part)) tokenClass = "code-number";
      else if (["build_nip_agent", "draft_response", "run"].includes(part)) tokenClass = "code-function";
      return tokenClass ? <span className={tokenClass} key={index}>{part}</span> : part;
    });
  };

  return (
    <article className="nip-case-study">
      <header className="nip-project-heading">
        <span className="nip-project-image" aria-hidden="true" />
        <div>
          <p className="nip-eyebrow">{story.eyebrow}</p>
          <h1>{story.title}</h1>
          <p>{story.intro}</p>
        </div>
      </header>

      <section className="nip-story-section" aria-label={locale === "en" ? "Project story" : "História do projeto"}>
        {story.steps.map(([title, body]) => (
          <article className="nip-story-step" key={title}>
            <h2>{title}</h2>
            <p>{body}</p>
          </article>
        ))}
      </section>

      <section className="nip-financial" aria-labelledby="nip-financial-title">
        <div>
          <p className="nip-eyebrow">{locale === "en" ? "Why the clock matters" : "Por que o prazo pesa"}</p>
          <h2 id="nip-financial-title">{story.financialTitle}</h2>
          <p>{story.impact}</p>
        </div>
        <div className="nip-fine-grid">
          {story.financial.map(([amount, detail]) => (
            <article key={amount}>
              <strong>{amount}</strong>
              <p>{detail}</p>
            </article>
          ))}
        </div>
        <div className="nip-solution">
          <h3>{locale === "en" ? "How this solution supports the deadline" : "Como a solução ajuda a cumprir o prazo"}</h3>
          <p>{story.solution}</p>
        </div>
        <p className="nip-note">{story.financialNote}</p>
      </section>

      <section className="nip-deadlines" aria-labelledby="nip-deadlines-title">
        <h2 id="nip-deadlines-title">{story.deadlineTitle}</h2>
        <dl>
          {story.deadlines.map(([deadline, responsibility]) => (
            <div key={deadline}>
              <dt>{deadline}</dt>
              <dd>{responsibility}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="nip-demo" aria-labelledby="nip-demo-title">
        <div className="nip-demo-heading">
          <div>
            <p className="nip-eyebrow">{story.demoLabel}</p>
            <h2 id="nip-demo-title">{story.complaint}</h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setGenerated(true);
              setGeneration((current) => current + 1);
            }}
            aria-controls="nip-generated-response"
            aria-expanded={generated}
          >
            {generated ? story.regenerateDraft : story.generateDraft}
          </button>
        </div>
        <blockquote>{story.complaintText}</blockquote>
        <div id="nip-generated-response" className={generated ? "nip-output nip-output-generated" : "nip-output"} aria-live="polite">
          {generated ? (
            <>
              <div className="nip-output-heading">
                <h3>{story.draftTitle}</h3>
                <span>{locale === "en" ? "Draft · Human review required" : "Rascunho · Requer revisão humana"}</span>
              </div>
              <p aria-hidden="true">{story.draft.slice(0, visibleCharacters)}</p>
              <span className="visually-hidden">{story.draft}</span>
            </>
          ) : (
            <p>{locale === "en" ? "Your generated response will appear here." : "A defesa gerada aparecerá aqui."}</p>
          )}
        </div>
        <p className="nip-note">{story.note}</p>
      </section>

      <section className="nip-impact">
        <h2>{story.impactTitle}</h2>
        <p>{locale === "en"
          ? "The response deadline and the care deadline are separate responsibilities. The timeline below shows why the case needs an early owner, a verified next step, and a record of what was done."
          : "O prazo de resposta e o prazo para garantir o atendimento são responsabilidades distintas. A linha do tempo abaixo mostra por que o caso precisa de acompanhamento desde cedo, de um próximo passo confirmado e do registro das providências."}</p>
        <div className="nip-sources">
          <a href="https://www.gov.br/ans/pt-br/assuntos/consumidor/notificacao-de-intermediacao-preliminar-nip" target="_blank" rel="noreferrer">
            {locale === "pt-BR" ? "Como funciona a NIP na ANS" : "How NIP works at Brazil’s ANS"}
          </a>
          <a href="https://www.gov.br/ans/pt-br/assuntos/consumidor/prazos-maximos-de-atendimento" target="_blank" rel="noreferrer">
            {story.sourceLabel}
          </a>
          <a href="https://bvsms.saude.gov.br/bvs/saudelegis/ans/2025/res_0659_31_12_2025.html" target="_blank" rel="noreferrer">
            {locale === "en" ? "Read the RN 659/2025 penalty schedule" : "Consultar a tabela de multas da RN 659/2025"}
          </a>
        </div>
      </section>

      <section className="nip-code-section" aria-label={locale === "en" ? "Agno code outline" : "Esqueleto de código Agno"}>
        <button
          className="nip-code-link"
          type="button"
          aria-expanded={codeVisible}
          aria-controls="nip-code-panel"
          onClick={() => setCodeVisible((visible) => !visible)}
        >
          {codeVisible
            ? (locale === "en" ? "Hide Agno code skeleton" : "Ocultar esqueleto do agente Agno")
            : story.codeLabel}
        </button>
        {codeVisible && (
          <div className="nip-code-editor" id="nip-code-panel">
            <div className="nip-code-editor-bar">
              <span aria-hidden="true"><i /><i /><i /></span>
              <p>nip_agent.py</p>
              <small>Python</small>
            </div>
            <pre aria-label={locale === "en" ? "Agno Python code example" : "Exemplo de código Python com Agno"}>
              <code>{codeLines.map((line, index) => (
                <span className="nip-code-line" key={index}>
                  <span className="nip-code-number" aria-hidden="true">{index + 1}</span>
                  <span>{highlightLine(line) || " "}</span>
                </span>
              ))}</code>
            </pre>
            <p className="nip-code-caption">
              {locale === "en"
                ? "Illustrative skeleton: data access, deadline tracking, and human approval belong in the surrounding application."
                : "Esqueleto ilustrativo: acesso aos dados, acompanhamento de prazos e aprovação humana ficam na aplicação ao redor do agente."}
            </p>
          </div>
        )}
      </section>
    </article>
  );
}
