# YASH — THE SERIES

A cinematic, streaming-inspired portfolio for **Yash Ramkrushna Kawde**: Cyber Security Student and Cybersecurity & IT Freelancer.
Every section is an episode, every project is an Original, and the whole site plays like a series.

> A personal portfolio with a fictional streaming-platform look. It is not affiliated with any streaming service and uses none of their logos.

## Run it locally

Requires **Node.js 18+**.

```bash
npm install
npm run images
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

Production build:

```bash
npm run build
npm run preview
```

The static site is written to `dist/` and can be deployed as-is to Vercel, Netlify, GitHub Pages, or any static host.

## Updating the content

**All content lives in one file: [`src/data/portfolio.ts`](src/data/portfolio.ts).** Every component reads from it.

| To change… | Edit |
| --- | --- |
| Name, intro, phone, email, LinkedIn, GitHub | `profile` |
| A project, or add a new one | `projects` |
| Achievements / certifications | `achievements`, `certifications` |
| Skills and their cross-references | `skillCategories`, `skillEvidence` |
| Seasons and episodes (My Journey) | `seasons` |
| Top 10 row | `topPicks` |
| ▶ Play Intro highlight reel | `introSlides` |
| Profile order (Yash / Recruiter / Security / Creative) | `viewerProfiles` |
| Opening studio card text | `profile.originalLabel` |

**Resume PDF (optional):** place your PDF in `public/assets/Yash_Kawde_Resume.pdf` and set `profile.resumePdf` in `src/data/portfolio.ts`.

**Photo (optional):** place `pic1.jpeg` (high-res photo) and `pic.png` (background-removed cutout with the same framing) in the project root, uncomment `profile.portrait` in `src/data/portfolio.ts`, and run:

```bash
npm run images
```

This rebuilds the responsive WebP portraits and the social share image (`og-image.jpg`) in `public/assets/`. Without `pic1.jpeg` and `pic.png`, the site displays a custom `YK` Cyber Security shield emblem.
