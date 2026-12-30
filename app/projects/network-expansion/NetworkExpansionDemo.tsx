"use client";

import { useState } from "react";
import type { Locale } from "../../global/content";
import type { networkExpansionContent } from "./content";

type Copy = (typeof networkExpansionContent)[Locale];

export default function NetworkExpansionDemo({ copy }: { copy: Copy }) {
  const [regionKey, setRegionKey] = useState("all");
  const [serviceKey, setServiceKey] = useState("all");
  const [discoveryRegionKey, setDiscoveryRegionKey] = useState("all");
  const [discoveryComplete, setDiscoveryComplete] = useState(false);
  const [selectedId, setSelectedId] = useState<string>(copy.opportunities[0].id);
  const [stageProgress, setStageProgress] = useState<Record<string, number>>({});

  const visibleOpportunities = copy.opportunities.filter((opportunity) =>
    (regionKey === "all" || opportunity.regionKey === regionKey)
      && (serviceKey === "all" || opportunity.serviceKey === serviceKey),
  );
  const selected = visibleOpportunities.find((opportunity) => opportunity.id === selectedId)
    ?? visibleOpportunities[0];
  const selectedStage = selected ? (stageProgress[selected.id] ?? selected.stageIndex) : 0;
  const regionOptions = Array.from(new Map<string, string>(
    copy.opportunities.map((opportunity) => [opportunity.regionKey, opportunity.region]),
  ).entries());
  const serviceOptions = Array.from(new Map<string, string>(
    copy.opportunities.map((opportunity) => [opportunity.serviceKey, opportunity.service]),
  ).entries());
  const candidateRegionOptions = Array.from(new Map<string, string>(
    copy.discoveryCandidates.map((candidate) => [candidate.regionKey, candidate.region]),
  ).entries());
  const visibleCandidates = copy.discoveryCandidates.filter((candidate) =>
    discoveryRegionKey === "all" || candidate.regionKey === discoveryRegionKey,
  );

  function advanceSelectedStage() {
    if (!selected) return;
    setStageProgress((current) => ({
      ...current,
      [selected.id]: Math.min(selectedStage + 1, copy.stageLabels.length - 1),
    }));
  }

  function openCandidateOpportunity(opportunityId: string, region: string, service: string) {
    setRegionKey(region);
    setServiceKey(service);
    setSelectedId(opportunityId);
    document.getElementById("network-opportunities")?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      block: "start",
    });
  }

  return (
    <section className="network-demo" aria-labelledby="network-demo-title">
      <div className="network-demo-heading">
        <div>
          <p className="network-eyebrow">{copy.demoLabel}</p>
          <h2 id="network-demo-title">{copy.demoTitle}</h2>
          <p>{copy.demoIntro}</p>
        </div>
        <span className="network-sample-badge">
          <i aria-hidden="true" />
          {copy.sampleBadge}
        </span>
      </div>

      <div className="network-dashboard">
        <header className="network-dashboard-header">
          <div>
            <span className="network-dashboard-mark" aria-hidden="true">N</span>
            <div>
              <p>{copy.workspaceName}</p>
              <small>{copy.dashboardSubtitle}</small>
            </div>
          </div>
          <span className="network-demo-date">{copy.snapshotLabel}</span>
        </header>

        <div className="network-metrics" role="group" aria-label={copy.overviewTitle}>
          {copy.metrics.map(([value, label, detail]) => (
            <article className="network-metric" key={label}>
              <small>{label}</small>
              <strong>{value}</strong>
              <span>{detail}</span>
            </article>
          ))}
        </div>

        <section className="network-discovery" aria-labelledby="network-discovery-title">
          <div className="network-discovery-heading">
            <div>
              <p className="network-eyebrow">{copy.discoveryLabel}</p>
              <h3 id="network-discovery-title">{copy.discoveryTitle}</h3>
              <p>{copy.discoveryIntro}</p>
            </div>
            <div className="network-discovery-control">
              <label>
                <span>{copy.discoveryRegionLabel}</span>
                <select
                  value={discoveryRegionKey}
                  onChange={(event) => {
                    setDiscoveryRegionKey(event.target.value);
                    setDiscoveryComplete(false);
                  }}
                >
                  <option value="all">{copy.allRegions}</option>
                  {candidateRegionOptions.map(([key, region]) => <option value={key} key={key}>{region}</option>)}
                </select>
              </label>
              <button className="network-search-button" type="button" onClick={() => setDiscoveryComplete(true)}>
                {copy.searchCandidates}
              </button>
            </div>
          </div>
          <p className="network-discovery-source">{copy.discoverySource}</p>
          {discoveryComplete ? (
            <div className="network-candidate-results" aria-live="polite">
              <h4>{copy.discoveryResults}</h4>
              <div className="network-candidate-list">
                {visibleCandidates.map((candidate) => (
                  <article className="network-candidate-card" key={candidate.id}>
                    <div className="network-candidate-topline">
                      <small>{candidate.id}</small>
                      <span>{copy.discoveryCategory}</span>
                    </div>
                    <strong>{candidate.hospital}</strong>
                    <p>{candidate.region} · {candidate.service}</p>
                    <p className="network-candidate-fit">{copy.internalFit}</p>
                    <button
                      type="button"
                      onClick={() => openCandidateOpportunity(candidate.opportunityId, candidate.regionKey, candidate.serviceKey)}
                    >
                      {copy.openOpportunity}
                      <span aria-hidden="true">↘</span>
                    </button>
                  </article>
                ))}
              </div>
            </div>
          ) : (
            <p className="network-discovery-waiting">{copy.discoveryWaiting}</p>
          )}
        </section>

        <div className="network-demo-toolbar">
          <h3 id="network-opportunities">{copy.opportunityListTitle}</h3>
          <div className="network-filters">
            <label>
              <span>{copy.regionLabel}</span>
              <select value={regionKey} onChange={(event) => setRegionKey(event.target.value)}>
                <option value="all">{copy.allRegions}</option>
                {regionOptions.map(([key, region]) => <option value={key} key={key}>{region}</option>)}
              </select>
            </label>
            <label>
              <span>{copy.serviceLabel}</span>
              <select value={serviceKey} onChange={(event) => setServiceKey(event.target.value)}>
                <option value="all">{copy.allServices}</option>
                {serviceOptions.map(([key, service]) => <option value={key} key={key}>{service}</option>)}
              </select>
            </label>
          </div>
        </div>

        <div className="network-opportunity-layout">
          <div className="network-opportunity-list" role="group" aria-label={copy.opportunityCountLabel}>
            {visibleOpportunities.length ? visibleOpportunities.map((opportunity) => {
              const active = selected?.id === opportunity.id;
              const currentStage = stageProgress[opportunity.id] ?? opportunity.stageIndex;

              return (
                <button
                  className={`network-opportunity${active ? " network-opportunity-active" : ""}`}
                  type="button"
                  key={opportunity.id}
                  aria-pressed={active}
                  onClick={() => setSelectedId(opportunity.id)}
                >
                  <span className="network-opportunity-topline">
                    <small>{opportunity.id}</small>
                    <i className={`network-priority network-priority-${opportunity.priority}`} />
                  </span>
                  <strong>{opportunity.hospital}</strong>
                  <span>{opportunity.service} · {opportunity.region}</span>
                  <small className="network-opportunity-stage">{copy.stageLabels[currentStage]}</small>
                </button>
              );
            }) : <p className="network-no-results">{copy.noResults}</p>}
          </div>

          <article className="network-detail-card" aria-live="polite">
            {selected ? (
              <>
                <div className="network-detail-topline">
                  <p className="network-eyebrow">{copy.detailLabel} · {selected.id}</p>
                  <span className={`network-priority-label network-priority-label-${selected.priority}`}>
                    <i className={`network-priority network-priority-${selected.priority}`} />
                    {selected.priority === "high" ? copy.highPriority : copy.mediumPriority}
                  </span>
                </div>
                <h3>{selected.hospital}</h3>
                <p className="network-detail-location">{selected.region} · {selected.service}</p>

                <div className="network-detail-facts">
                  <div>
                    <small>{copy.productLabel}</small>
                    <p>{selected.product}</p>
                  </div>
                  <div>
                    <small>{copy.ownerLabel}</small>
                    <p>{selected.owner}</p>
                  </div>
                </div>

                <div className="network-rationale">
                  <small>{copy.reasonLabel}</small>
                  <p>{selected.reason}</p>
                </div>

                <div className="network-next-action">
                  <span aria-hidden="true">
                    <svg viewBox="0 0 20 20" fill="none">
                      <path d="M4 10h11m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <div>
                    <small>{copy.nextActionLabel}</small>
                    <p>{selected.nextAction}</p>
                  </div>
                </div>

                <div className="network-stage-section">
                  <div className="network-stage-heading">
                    <small>{copy.stagesTitle}</small>
                    <span>{copy.selectedStatus}: {copy.stageLabels[selectedStage]}</span>
                  </div>
                  <ol className="network-stage-list">
                    {copy.stageLabels.map((stage, index) => (
                      <li className={index <= selectedStage ? "network-stage-done" : ""} key={stage} aria-current={index === selectedStage ? "step" : undefined}>
                        <span aria-hidden="true">{index < selectedStage ? "✓" : String(index + 1).padStart(2, "0")}</span>
                        <small>{stage}</small>
                      </li>
                    ))}
                  </ol>
                  <button
                    className="network-advance-button"
                    type="button"
                    onClick={advanceSelectedStage}
                    disabled={selectedStage >= copy.stageLabels.length - 1}
                  >
                    {selectedStage >= copy.stageLabels.length - 1 ? copy.atFinalStage : copy.advanceStage}
                    {selectedStage < copy.stageLabels.length - 1 && <span aria-hidden="true">→</span>}
                  </button>
                </div>
              </>
            ) : (
              <p className="network-no-results">{copy.emptySelection}</p>
            )}
          </article>
        </div>
      </div>

      <p className="network-demo-note">{copy.sampleData}</p>
      <aside className="network-business-insight">
        <span aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M4 18.5V5.5m0 13h16M7.5 15l4-4 3 2 5-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M15.5 7H20v4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <div>
          <h3>{copy.gapInsightTitle}</h3>
          <p>{copy.gapInsight}</p>
        </div>
      </aside>
    </section>
  );
}
