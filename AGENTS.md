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

- Follow the supplied reference layout closely, including its full-screen hero, left-aligned serif headline, compact pill, generous spacing, rounded project panel, and five stacked project rows.
- Use the current light theme with warm off-white and neutral surfaces. Use healthcare green as the sole accent family, with restrained mint gradients. Do not reintroduce purple accents unless Kauã requests them.
- Use a dark green hero with a full-width code image, a soft green lower gradient, and a white serif headline. Fade the first headline line.
- Style the projects area with a pale green background gradient, faint oversized serif lettering, a centered rounded light panel, a green-gradient header, and five rows with circular code thumbnails, serif titles, monospace subtitles, and circular chevrons.
- Use Newsreader for serif text and IBM Plex Mono for labels and project subtitles.
- Use subtle glass effects for the header links, language selector, name badge, and project rows. Keep surfaces light and translucent with restrained green reflections and soft shadows.
- Include a scroll cue in the hero. Use gentle scroll-driven parallax and project reveal motion, plus small hover and press feedback. Respect reduced-motion preferences and keep native scrolling usable.
- Keep the GitHub and LinkedIn links in the header and footer. Provide Portuguese and English versions with a visible language selector. Detect the browser's preferred language on the first visit and remember a manually selected language.
- Keep layouts responsive, preserve readable contrast, and avoid adding decorative text that does not help the visitor.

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
