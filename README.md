[![Muhammad Faisal — Full-Stack Cloud Developer](public/og-image.png)](https://mfaisal-portfolio.vercel.app/)

# Muhammad Faisal · Developer portfolio

**[Visit the live portfolio](https://mfaisal-portfolio.vercel.app/)** · [Download my CV](https://mfaisal-portfolio.vercel.app/cv-muhammad-faisal.pdf) · [Contact me](https://mfaisal-portfolio.vercel.app/contact)

I'm a software engineering student at NUML Faisalabad, Pakistan. I build real-time web applications and work on their AWS deployments. My projects explore how to tell when a bus location is out of date and how to diagnose a slow API even when its uptime checks pass.

## Featured projects

| Project | Engineering focus | Explore |
| --- | --- | --- |
| **Smart Safar** | Our final year project tracks buses in Faisalabad. As the team's cloud engineer, I worked on deploying the frontend to AWS Amplify and the Node.js API to Elastic Beanstalk. The app distinguishes live GPS updates from last known positions. | [Demo](https://main.d1h2a231vh6m10.amplifyapp.com/) · [Code](https://github.com/Mr-M-Faisal/Smart-Public-Transit-Tracking-System) |
| **CloudPulse** | I built a monitoring dashboard that pairs HTTP response times with Linux CPU, memory and network readings. The dashboard requires sign-in. | [Demo](https://cloud-pulse-beta.vercel.app/) · [Code](https://github.com/Mr-M-Faisal/CloudPulse) |
| **RescueGrid** | An academic simulation lets teams practice ambulance dispatch in Faisalabad, from a fictional incident report to hospital handover. | [Project details](https://mfaisal-portfolio.vercel.app/projects) |

## Background and research

- [**About me**](https://mfaisal-portfolio.vercel.app/about) covers my technical skills, education and [DevOps learning roadmap](https://mfaisal-portfolio.vercel.app/about?tab=roadmap).
- [**Experience**](https://mfaisal-portfolio.vercel.app/about?tab=experience) includes my DecodeLabs virtual internship in cloud computing and notes on testing and deploying services.
- [**Certificates**](https://mfaisal-portfolio.vercel.app/certificates) include the internship completion certificate and my cybersecurity workshop participation certificate.
- [**Research**](https://mfaisal-portfolio.vercel.app/research) introduces the paper my team is preparing on Smart Safar and real-time bus tracking.

## How the portfolio works

This repository contains the portfolio website. It uses **React 19**, **TypeScript** and **TanStack Start** for server-rendered pages. TanStack Router handles navigation and gives each About tab a shareable URL. Tailwind CSS 4, Radix UI, Motion and Lucide provide the styling, interactive controls, animations and icons.

Vite and Nitro build the site. Vercel deploys the production site from `main`.

## Run locally

Use Node.js 24 and Bun. The content tests also require Python 3 and use only its standard library.

```sh
git clone https://github.com/Mr-M-Faisal/My-Portfolio.git
cd My-Portfolio
bun install --frozen-lockfile
bun run dev
```

Open the local URL printed by Vite. No API keys or database setup are required.

### Checks and production preview

Run these commands from the repository root. Build before starting the preview server.

```sh
bun run lint
bun run tsc --noEmit
python -B tests/test_portfolio_rules.py
bun run build
bun run preview
```

The preview defaults to [127.0.0.1:4173](http://127.0.0.1:4173/). The Python tests check local assets, route references and project URLs in the source. They do not check whether external sites are online.

## Update the portfolio

| To change | Edit |
| --- | --- |
| Pages and About tabs | [Route files](src/routes/) and [About tab definitions](src/routes/about.tsx) |
| Project cards and dialogs | [Projects.tsx](src/components/portfolio/Projects.tsx) and [16:9 WebP previews](public/images/projects/) |
| Training and credentials | [Certificates.tsx](src/components/portfolio/Certificates.tsx) and [public PDFs and previews](public/certificates/) |
| Experience and research | [LearningLog.tsx](src/components/portfolio/LearningLog.tsx) and [Research.tsx](src/components/portfolio/Research.tsx) |
| Theme and navigation | [Global styles](src/styles.css) and [Nav.tsx](src/components/portfolio/Nav.tsx) |
| Search and social metadata | [Shared metadata](src/lib/portfolio-head.ts), [sitemap](public/sitemap.xml) and [robots.txt](public/robots.txt) |

TanStack Router generates `src/routeTree.gen.ts` from the route files. Edit the routes directly and let the dev server regenerate the tree.

## Get in touch

[Email](mailto:mfaisalking68@gmail.com) · [GitHub](https://github.com/Mr-M-Faisal) · [LinkedIn](https://www.linkedin.com/in/muhammad-faisal-715080338/)
