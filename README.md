# Muhammad Faisal | Developer portfolio

[Visit my portfolio on AWS Amplify](https://main.d2k5cz6lsvlz9o.amplifyapp.com/)

I'm studying Software Engineering at NUML Faisalabad. I build real-time web applications, test their APIs and work on AWS deployments. This site brings together my projects and practical notes on running them.

## Featured projects

- [Smart Safar](https://github.com/Mr-M-Faisal/Smart-Public-Transit-Tracking-System) is our final year project for tracking public buses in Faisalabad. I'm the team's cloud engineer. [Open the transit app](https://main.d1h2a231vh6m10.amplifyapp.com/)
- [CloudPulse](https://github.com/Mr-M-Faisal/CloudPulse) combines Linux metrics with website and API checks. [Open the public site](https://cloud-pulse-beta.vercel.app/). Dashboard access requires sign-in.
- [RescueGrid](https://github.com/Mr-M-Faisal/RescueGrid) is an academic simulation for comparing ambulance dispatch decisions using fictional incidents.

## How the site works

The homepage highlights featured work. Separate pages cover About, Projects, Certificates, Research and Contact. The About tabs link directly to skills, experience, education and the learning roadmap.

React 19 and TypeScript run on TanStack Start and TanStack Router. Vite builds the site. Tailwind CSS 4, Motion and Lucide provide the visual system. Project details use the existing shadcn/ui dialog built on Radix.

## Local development

Use Node.js 24 and Bun with the committed lockfile.

```sh
git clone https://github.com/Mr-M-Faisal/My-Portfolio.git
cd My-Portfolio
bun install --frozen-lockfile
bun run dev
```

Use the URL printed by Vite. Run the checks and production build from the repository root.

```sh
bun run lint
bun run tsc --noEmit
python -B tests/test_portfolio_rules.py
bun run build
bun run preview
```

The preview command serves the generated Nitro worker and public files on localhost using Bun. The content checks use Python 3 and its standard library. Use `bun run format` to format the repository.

## Editing and hosting

- `src/routes/index.tsx` defines the homepage and structured data. Each page in `src/routes/` uses shared metadata from `src/lib/portfolio-head.ts`.
- `src/components/portfolio/` contains the section components. Edit the arrays in Projects, Skills, LearningLog and Learning to update the content.
- `src/components/ui/` contains the shared controls. The card effects and theme live in `src/styles.css`.
- `public/` contains the portrait, CV, sharing image, icons, sitemap and robots file. Add 16:9 WebP previews under `public/images/projects/`.
- `vite.config.ts` configures the TanStack Start server entry. Nitro defaults to the Cloudflare module preset for local builds and supports hosting-specific presets. Keep the existing hosting settings and check the server-rendered homepage, assets and CV on a preview before releasing a new revision.

## Contact

[Email](mailto:mfaisalking68@gmail.com) · [GitHub](https://github.com/Mr-M-Faisal) · [LinkedIn](https://www.linkedin.com/in/muhammad-faisal-715080338/)
