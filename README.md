# Company Website — Software & Cloud Solutions

An Astro website for a software and cloud company: home, services, experience and projects, articles, about, and contact.

## Run locally

Install Node.js (LTS), open a terminal in this folder, and run:

```bash
npm install
npm run dev
```

Open the local URL printed by Astro (usually `http://localhost:4321`).

## Before you publish: fill in the placeholders

Search the project for these values and replace them with your company's details:

- `Your Company`, `Your City, Country`, `Your time zone` — `src/config/site.ts`
- `hello@example.com`, `+00 000 000 0000`, `https://www.example.com` — `src/config/site.ts`, `astro.config.mjs`, `public/robots.txt`
- LinkedIn and GitHub URLs — `src/config/site.ts`
- `[Client name]`, `[Year]`, `[X]` — `src/config/site.ts` (projects) and `src/pages/index.astro` (stats)
- `[Describe your company…]` — `src/pages/about.astro`
- Logo — add `public/images/logo.png` (used for link previews) and replace `public/favicon.svg` if you have a brand mark.

## Website content

- **Home:** introduction, offerings, services, featured project, technical skills, and latest articles.
- **Experience:** projects delivered for clients (`experience` in `src/config/site.ts`).
- **About:** company summary and how the team works.
- **Articles:** technical notes written in Markdown.
- **Contact:** email, LinkedIn and GitHub.

## Add a new article

```bash
npm run new -- "Docker Networking Explained" --category Docker --tags Docker,Networking
```

This creates a draft in `src/content/blog/`. Set `draft: false` when it is ready. The URL comes from the file name.

## Site mode: full or basic

At the top of `src/config/site.ts`:

- `freelanceMode = true` shows the Services page, availability and contact calls to action.
- `freelanceMode = false` hides them and shows only the company profile, projects and articles.

## Deployment

`.github/workflows/deploy.yml` builds the site and deploys it to GitHub Pages on every push to `main`. If you use a custom domain, add a `public/CNAME` file containing that domain.
