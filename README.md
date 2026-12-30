# Kauã Barreto · Portfolio

A bilingual portfolio built with Next.js and TypeScript. It presents product work through the business problems, workflows, and operational context behind each solution, drawing on two years of experience with healthcare systems.

## Run locally

Requirements: Node.js 20.9 or newer and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The root route chooses Portuguese or English from the browser language and remembers a language selected on the site.

Available scripts:

```bash
npm run dev    # Start the local development server
npm run build  # Create a production build
npm run start  # Serve a production build
```

## Project examples

- **NIP response:** a Portuguese supplementary-health complaint response demo and an English explanation of the Brazilian context. The illustrative Agno/Python architecture is in `app/projects/nip-response/nip_defense.py`.
- **Hospital contracting:** a TypeScript workflow demo that assembles a sample five-part agreement and creates a PDF in the browser.
- **Network expansion radar:** a localized prototype for prioritizing hospital partnership opportunities and tracking next actions.

Interactive examples use sample data. They do not connect to live health-plan, hospital, mapping, negotiation, email, or signature systems, and they do not claim measured business outcomes. Code and project pages identify illustrative workflows where relevant.

## Architecture

The app uses a small feature-based structure:

```text
app/
  global/       Shared layout, language switcher, and site copy
  home/         Homepage and project carousel
  projects/     Project-specific pages, content, styles, and demos
  [locale]/     Localized Next.js route adapters
public/         Static project imagery
```

The supported locales are `pt-BR` and `en`. Shared layout and copy live in `app/global`; homepage implementation lives in `app/home`; each project's implementation and content stay together in `app/projects/<project-slug>`. Files under `app/[locale]` connect localized URLs to those implementations.

## Main technologies

- Next.js 16 and React 19
- TypeScript
- CSS Modules and project-scoped CSS
- Newsreader and IBM Plex Mono fonts
