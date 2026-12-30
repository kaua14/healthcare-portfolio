# Hospital Network Expansion Radar

## Product concept

An internal planning workspace for health plans that rely on partner hospitals. It helps provider-network teams decide where to pursue partnerships, manage each opportunity, and see what is slowing expansion.

This is an original portfolio prototype with sample data. It is not a deployed product and does not claim measured business results.

## Business problem

A plan without its own hospital network needs to build partnerships that fit its products, covered services, target regions, and members' needs. When opportunity signals, hospital conversations, and follow-ups live in separate spreadsheets or inboxes, teams can spend time on low-fit leads while higher-priority gaps remain unattended.

## Business value hypothesis

By putting network gaps and hospital opportunities in one explainable workflow, the product could help a health plan:

- focus partnership effort on regions and services with stronger business need;
- reduce time lost to incomplete lead information and missed follow-ups;
- see which opportunities are stalled before they become stale;
- make its hospital-network expansion easier to coordinate across commercial and provider-network teams;
- strengthen the plan's offer to employers and members as suitable partnerships become contracted and operational.

These are hypotheses to validate in a real pilot. The prototype must not claim that it guarantees access, grows revenue, increases market value, or produces a specific percentage improvement.

## Primary user

Provider-network expansion analyst or manager at a health plan that contracts with hospitals instead of operating its own hospital network.

## Core workflow

1. Review aggregated network gaps by region, service line, and health-plan product.
2. Open an opportunity and see the business reason it was prioritized.
3. Review a candidate hospital's fit, known service capacity, and next action.
4. Move the opportunity through identified, contact, negotiation, validation, contracted, and operational stages.
5. Record an owner, next step, due date, and decision history so the team can act on stalled opportunities.
6. Review the pipeline and stage aging to decide where the team should focus next.

## Prototype screens

- **Expansion overview:** sample network gaps, opportunities by stage, and follow-ups that need attention.
- **Opportunity detail:** region, service line, relevant product, fit rationale, candidate hospital, owner, next action, and history.
- **Partnership pipeline:** a simple stage board or list that makes the next business action clear.

Every number and organization in the demo must be visibly sample data. Do not use patient-level information. Prioritization should show its reasons directly instead of presenting a mysterious score.

## Pilot measures to evaluate later

The prototype reports no impact metrics. A real pilot could compare a baseline with the workflow in use, using measures such as:

- median days from identified opportunity to signed agreement;
- share of opportunities with an owner and dated next action;
- overdue follow-ups and time spent in each pipeline stage;
- number of prioritized regional or service gaps that reach operational contracting.

Any result would need a defined period, source, and comparison before appearing as a portfolio claim.

## Scope boundaries

- No patient records, clinical decisions, claims adjudication, or authorization workflow.
- No automatic promise that a hospital is available, suitable, or covered for a member.
- No real provider directory, map, Monday.com, email, or contract-signing integration in the initial prototype.
- A future Google Places connection may support geographic discovery only. Confirm current Google Maps data, storage, and attribution rules before implementation; evaluate commercial fit with health-plan-owned or separately licensed data.
- No opaque AI or unverified financial, regulatory, or network-adequacy claims.

## Proposed phases

1. **Product definition:** approve this problem, user, workflow, screens, and business-value hypothesis.
2. **Visual prototype:** implement a localized, interactive demo using clearly marked sample data.
3. **Full-stack build:** after reviewing the visual prototype, add persistence and the opportunity workflow with a simple, documented architecture.
4. **Case-study writing:** describe the decisions and implementation as an original portfolio project, with no invented production outcomes.

## Review checkpoint

Confirm the business problem and core workflow before implementation. Keep later phases local and available for VS Code review before approval or commit.
