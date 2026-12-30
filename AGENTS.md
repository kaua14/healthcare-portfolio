# Portfolio development rules

## Architecture

- Build the portfolio with Next.js.
- Use only simple, easy-to-understand architecture. Avoid unnecessary folders, layers, and abstractions.
- Write code identifiers, file and folder names, and technical documentation in clear English. Localize comments inside user-facing code examples to the selected page language.
- Keep homepage-specific components, content composition, assets, and styles in `app/home`. Keep site-wide shared components, locale copy, and shared styles in `app/global`.
- Keep project-specific components, content, styles, assets, and code examples together in `app/projects/<project-slug>`. Keep only the required Next.js route adapter at the localized route path, and let shared portfolio components consume project data through props.
- Keep Next.js entry files such as `app/page.tsx`, `app/layout.tsx`, and localized route files at the paths Next.js requires. Make them thin adapters that import implementation from `home`, `global`, or a project folder. Keep `app/globals.css` as the global stylesheet entry and import shared styles from `app/global`.
- Keep the localized route slugs beside the project content. The Next.js route adapter should validate the locale and slug, then render the project page without holding project copy or presentation details.
- Keep shared components such as the project carousel generic. Pass each project's title, topic, image, and destination through props instead of adding project-specific branches to shared UI.

## Business and product positioning

- Present Kauã as a digital product builder who starts by understanding the business model, users, operations, constraints, and workflow before choosing technology.
- Use Kauã's two years working with healthcare systems as evidence that he can apply this approach in a complex, regulated environment. Healthcare is a strong case-study context, not his only professional identity or industry.
- Lead each case study with its business problem and the people involved. Show how the model works, where the operational friction sits, Kauã's contribution, and any verified outcome. Use healthcare operations, system integration, and workflow automation as examples when they fit. Do not make machine learning a featured project unless Kauã explicitly asks for it.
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

## Project page template

- Use `app/projects/<project-slug>` as the home for everything specific to a project: page components, localized copy, page styles, images, code examples, and localized route slugs.
- Keep project pages on the same visual system as the homepage: warm light surfaces, healthcare green accents, Newsreader headings, IBM Plex Mono labels, generous spacing, rounded panels, restrained glass, and soft shadows.
- Start a case study with a compact project image and eyebrow, a clear serif title, and a short introduction. Follow with a readable story of the problem, context, and learning or contribution.
- Use focused visual sections for the workflow, impact, constraints, and evidence. Use cards or a timeline where they make relationships easier to understand. Include financial or regulatory values only when verified, identify their scope and effective date, and link to authoritative sources.
- When a project has an interactive demo, keep its inputs and output in a clear panel. Let generated text appear progressively when appropriate, provide a way to generate it again, and respect reduced-motion preferences. Keep review or educational notes outside the generated customer-facing text.
- When showing code, use a collapsible editor-style panel with a dark surface, syntax colors, line numbers, and comments in the selected language. Label the code as illustrative when it is a skeleton; keep names and structure readable and avoid implying that omitted integrations are implemented.
- Translate all visitor-facing copy and route slugs into Portuguese and English. The language switcher should preserve the current project page and map to that project's slug in the other language.
- Keep the project page responsive and animate sections gently on entry or scroll. Preserve normal scrolling, keyboard access, readable contrast, and reduced-motion behavior.
- Use clearly marked example data in the surrounding demo UI. Keep generated response text natural and focused on the recipient; do not call its contact details or case facts fictional inside the response itself.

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
