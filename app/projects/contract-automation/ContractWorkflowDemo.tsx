"use client";

import { useEffect, useState } from "react";
import type { Locale } from "../../global/content";
import type { contractContent } from "./content";
import { createContractPdf } from "./pdf";

type Copy = (typeof contractContent)[Locale];

export default function ContractWorkflowDemo({ copy, locale }: { copy: Copy; locale: Locale }) {
  const [activeStep, setActiveStep] = useState(-1);
  const [running, setRunning] = useState(false);
  const [codeOpen, setCodeOpen] = useState(false);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const completed = activeStep === copy.workflowSteps.length - 1 && !running;
  const documentReady = activeStep >= 1;

  useEffect(() => {
    if (!documentReady) {
      setPdfUrl(null);
      return;
    }

    const pdf = createContractPdf({
      title: copy.contractDocumentTitle,
      reference: copy.dealReference,
      sections: copy.contractSections,
      locale,
    });
    const objectUrl = URL.createObjectURL(pdf);
    setPdfUrl(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [documentReady, copy.contractDocumentTitle, copy.contractSections, copy.dealReference, locale]);

  useEffect(() => {
    if (!running) return;

    if (activeStep >= copy.workflowSteps.length - 1) {
      const timeout = window.setTimeout(() => setRunning(false), 420);
      return () => window.clearTimeout(timeout);
    }

    const timeout = window.setTimeout(() => {
      setActiveStep((current) => current + 1);
    }, 640);

    return () => window.clearTimeout(timeout);
  }, [activeStep, copy.workflowSteps.length, running]);

  const codeLines = [
    "type MondayItem = { id: string; values: Record<string, string> };",
    "type NegotiatedDeal = {",
    "  reference: string;",
    "  customer: string; provider: string; scope: string; networkDetails: string;",
    "  term: string;",
    "  commercialTerms: string; recipient: string;",
    "  signers: string[];",
    "};",
    "type ContractPart = { title: string; body: string };",
    "",
    "type Services = {",
    "  renderDocument(parts: ContractPart[]): Promise<Uint8Array>;",
    "  createEnvelope(document: Uint8Array, signers: string[]): Promise<{ id: string; url: string }>;",
    "  sendEmail(to: string, document: Uint8Array, signingUrl: string): Promise<void>;",
    "  watchSignature(envelopeId: string, onChange: (status: string) => void): Promise<void>;",
    "  saveStatus(reference: string, status: string): Promise<void>;",
    "};",
    "",
    copy.codeComments[0],
    "function collectDeal(item: MondayItem): NegotiatedDeal {",
    "  return {",
    "    reference: item.id, customer: item.values.customer,",
    "    provider: item.values.provider, scope: item.values.scope,",
    "    networkDetails: item.values.networkDetails,",
    "    term: item.values.term, commercialTerms: item.values.price,",
    "    recipient: item.values.recipient,",
    "    signers: item.values.signers.split(\",\").map((value) => value.trim()),",
    "  };",
    "}",
    "",
    copy.codeComments[1],
    "function buildContractParts(deal: NegotiatedDeal): ContractPart[] {",
    "  return [",
    '    { title: "1. Parties", body: `${deal.customer} / ${deal.provider}` },',
    "    { title: \"2. Scope\", body: deal.scope },",
    "    { title: \"3. Network and access\", body: deal.networkDetails },",
    "    { title: \"4. Commercial terms\", body: deal.commercialTerms },",
    '    { title: "5. Term and signatures", body: `${deal.term}; ${deal.signers.join(", ")}` },',
    "  ];",
    "}",
    "",
    "async function runContractFlow(item: MondayItem, services: Services) {",
    "  const deal = collectDeal(item);",
    "  const parts = buildContractParts(deal);",
    "  const document = await services.renderDocument(parts);",
    "  const envelope = await services.createEnvelope(document, deal.signers);",
    "  await services.sendEmail(deal.recipient, document, envelope.url);",
    "  await services.watchSignature(envelope.id, (status) => {",
    "    void services.saveStatus(deal.reference, status);",
    "  });",
    "",
    "  return envelope.id;",
    "}",
  ];

  const highlightLine = (line: string) => {
    const tokenPattern = /\/\/.*|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\b(?:type|async|function|await|return|const|void|if|throw|new)\b|\b(?:MondayItem|NegotiatedDeal|ContractPart|Services|Record|Promise|Uint8Array|string)\b|\b[a-zA-Z_][a-zA-Z0-9_]*\b|\s+|[^\s]/g;
    const parts = line.match(tokenPattern) ?? [];

    return parts.map((part, index) => {
      let tokenClass = "";
      if (part.startsWith("//")) tokenClass = "contract-code-comment";
      else if (/^[\"']/.test(part)) tokenClass = "contract-code-string";
      else if (/^(type|async|function|await|return|const|void|if|throw|new)$/.test(part)) tokenClass = "contract-code-keyword";
      else if (/^(MondayItem|NegotiatedDeal|ContractPart|Services|Record|Promise|Uint8Array|string)$/.test(part)) tokenClass = "contract-code-type";
      else if (["collectDeal", "buildContractParts", "runContractFlow", "renderDocument", "createEnvelope", "sendEmail", "watchSignature", "saveStatus"].includes(part)) tokenClass = "contract-code-function";
      return tokenClass ? <span className={tokenClass} key={index}>{part}</span> : part;
    });
  };

  return (
    <section className="contract-demo" aria-labelledby="contract-demo-title">
      <div className="contract-demo-heading">
        <div>
          <p className="contract-eyebrow">{copy.demoLabel}</p>
          <h2 id="contract-demo-title">{copy.demoTitle}</h2>
          <p>{copy.demoIntro}</p>
        </div>
        <button
          type="button"
          onClick={() => {
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
              setActiveStep(copy.workflowSteps.length - 1);
              setRunning(false);
              return;
            }
            setActiveStep(0);
            setRunning(true);
          }}
          disabled={running}
        >
          {running ? copy.running : completed ? copy.runAgain : copy.runDemo}
        </button>
      </div>

      <div className="contract-demo-grid">
        <div className="contract-flow-column">
          <article className="contract-deal-card">
            <span>{copy.dealTitle}</span>
            <strong>{copy.dealReference}</strong>
            <p>{copy.dealCompany} · {copy.dealService}</p>
            <small>{copy.dealValue}</small>
          </article>

          <div className="contract-step-list" aria-live="polite">
            <h3>{copy.stepsTitle}</h3>
            <ol>
              {copy.workflowSteps.map((label, index) => {
                const isCurrent = running && activeStep === index;
                const isComplete = index < activeStep || (!running && index <= activeStep);

                return (
                  <li className={isCurrent ? "contract-step-active" : isComplete ? "contract-step-complete" : ""} key={label}>
                    <span aria-hidden="true">{isComplete ? "✓" : String(index + 1).padStart(2, "0")}</span>
                    <p>{label}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        <div className="contract-result-column">
          <article className="contract-document-card">
            <div className="contract-result-heading">
              <h3>{copy.contractTitle}</h3>
              <span>{activeStep >= 1 ? "PDF · DEMO" : copy.contractBadgePending}</span>
            </div>
            {activeStep >= 1 ? (
              <>
                <pre>
                  {copy.contractDocumentTitle}
                  {"\n\n"}
                  {copy.contractSections.map(([title, body], index) =>
                    `${String(index + 1).padStart(2, "0")}. ${title}\n${body}\n\n`,
                  )}
                </pre>
                {pdfUrl && (
                  <a
                    className="contract-pdf-download"
                    href={pdfUrl}
                    download={locale === "en" ? "sample-contract-demo.pdf" : "minuta-contrato-demo.pdf"}
                  >
                    {copy.downloadPdf}
                  </a>
                )}
              </>
            ) : (
              <p className="contract-empty-state">{copy.contractWaiting}</p>
            )}
          </article>

          <article className={activeStep >= 3 ? "contract-email-card contract-result-ready" : "contract-email-card"}>
            <h3>{copy.emailTitle}</h3>
            {activeStep >= 3 ? (
              <>
                <p>{copy.emailRecipient}</p>
                <p>{copy.emailSubject}</p>
              </>
            ) : (
              <p className="contract-empty-state">{copy.signatureWaiting}</p>
            )}
          </article>

          <p className="contract-signature-status" role="status">
            {activeStep >= 4 ? copy.signatureStatus : copy.waiting}
          </p>
        </div>
      </div>

      <p className="contract-demo-note">{copy.note}</p>

      <div className="contract-code-section">
        <button
          type="button"
          className="contract-code-toggle"
          aria-expanded={codeOpen}
          aria-controls="contract-code-panel"
          onClick={() => setCodeOpen((open) => !open)}
        >
          {codeOpen ? copy.hideCode : copy.codeLabel}
        </button>
        {codeOpen && (
          <div className="contract-code-editor" id="contract-code-panel">
            <div className="contract-code-editor-bar">
              <span aria-hidden="true"><i /><i /><i /></span>
              <p>contract_workflow.ts</p>
              <small>TypeScript</small>
            </div>
            <pre aria-label={locale === "en" ? "Illustrative TypeScript code" : "Esqueleto demonstrativo em TypeScript"}>
              <code>{codeLines.map((line, index) => (
                <span className="contract-code-line" key={index}>
                  <span className="contract-code-number" aria-hidden="true">{index + 1}</span>
                  <span>{highlightLine(line) || " "}</span>
                </span>
              ))}</code>
            </pre>
            <p className="contract-code-caption">{copy.codeCaption}</p>
          </div>
        )}
      </div>
    </section>
  );
}
