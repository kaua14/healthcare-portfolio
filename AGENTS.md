# Portfolio development rules

## Architecture

- Build the portfolio with Next.js.
- Use only simple, easy-to-understand architecture. Avoid unnecessary folders, layers, and abstractions.
- Write code identifiers, file and folder names, comments, and technical documentation in clear English.

## Healthcare product focus

- Present Kauã as a developer who understands healthcare operations and builds products for the teams behind them. Apply this focus to copy, imagery, project selection, and layout in every phase.
- Lead with healthcare problems and the people involved. Use experience in medical billing fraud detection, system integration, and workflow automation to demonstrate product knowledge. Explain technology in the context of those decisions.
- For each project, show the workflow, the problem, Kauã's contribution, and any verified outcome. Keep unused slots as placeholders. Never invent metrics, clinical experience, or project details.
- Use fictional data in mockups and keep patient and employer-confidential information private.

## Visual design

- Follow the supplied template closely. Preserve its proportions, spacing, colors, and typography. Focus on visuals only for now.
- Use a full-width photo with a dark, blurred lower edge. Place a white pill with a mint accent above a large, left-aligned serif headline near the bottom left. Fade the first line.
- Use a warm off-white background with soft mint gradients and oversized, faint serif lettering behind the centered, rounded project panel.
- Adapt the calendar header into a mint gradient project header. Reserve five stacked white rows for projects, each with a circular thumbnail, serif title, monospace subtitle, and circular chevron.

## Phases and review

- Present the phase plan and wait for explicit approval before starting implementation.
- Work on one phase at a time. Keep all changes local, unstaged, and available for review in VS Code.
- After each phase or revision, list all changed files, summarize the changes and checks, then stop for explicit approval.
- Apply requested revisions within the current phase and submit them for review again. Never treat silence as approval.
- Do not start the next phase until the current changes are approved. Push or deploy only when explicitly requested.

## Commits

- Create one commit per feature or bug fix, even within the same phase. Never bundle unrelated changes.
- Include the proposed commit messages in each review. Only after explicit approval, stage and commit the approved changes separately.
- Follow Conventional Commits. Use `feat: <description>` for features and `fix: <description>` for bug fixes. Write concise descriptions in English and use the appropriate type for other work, such as `docs` or `chore`.
