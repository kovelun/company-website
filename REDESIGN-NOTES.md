# Kovelun website refresh

## Positioning
Kovelun is presented as an independent software engineering practice. The site does not claim to be an agency or a staffed team. The About page explicitly explains the solo working model.

## Audience
- Founders and early product teams building a backend with .NET
- Product teams extending or improving an existing .NET application
- Engineering leads who need individual-contributor support across backend, cloud and delivery

## Main changes
- Replaced the previous hero and section composition with an editorial layout and a green / warm-neutral visual system.
- Reworked homepage messaging, audience targeting, service descriptions, About, Experience and Contact pages.
- Kept the professional experience examples separate from Kovelun client projects.
- Updated browser titles, page descriptions, Open Graph metadata and the Person structured data.
- Removed placeholder email and company social links from the public UI.

## Before publishing
1. Add the final production domain to `astro.config.mjs` (`site`) and `src/config/site.ts` (`url`). This enables canonical URLs and a working sitemap.
2. Add a real public email address and set `showEmail = true`, or add the correct LinkedIn profile URL in `src/config/site.ts`.
3. Confirm the public-facing name and spelling of Kovelun across the domain, logo and legal/trademark records.
4. Review every experience bullet for employer/client confidentiality and exact attribution.

## Local setup
Use Node.js 22.23.4 or newer for the installed Astro 7 release, then run:

```bash
npm ci
npm run dev
npm run build
```

## Positioning update — small-business projects

The public message now leads with practical software development for small businesses rather than a narrow .NET backend contractor profile. .NET remains the strongest professional foundation. Python is mentioned only for appropriately scoped scripts, automation and backend utilities. The site describes straightforward UI work honestly and explicitly avoids claiming advanced frontend specialization or a hidden delivery team.

Target clients: small businesses and owners in the UK and USA who need a focused business application, internal tool, API integration, workflow automation or help improving an existing application. Larger projects requiring specialist design, advanced frontend work or a multi-person team should be scoped transparently or referred out.
