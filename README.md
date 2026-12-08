# Ritik Vaidyasen — Portfolio

A single-page portfolio featuring selected software projects, experience, and ways to get in touch.

**[View the live portfolio](https://vaidyasen.github.io/my-portfolio/)** · [Featured projects](#featured-projects) · [Run locally](#run-locally) · [Make it your own](#make-it-your-own)

![Desktop view of the portfolio home page](docs/portfolio-desktop.png)

## Explore the portfolio

- **Work** presents four selected projects, with a short description, technology tags, and links to their repositories.
- **About** introduces my background and core toolkit.
- **Contact** provides an email link, while the navigation and profile links connect to my résumé and other profiles.

The layout adapts to smaller screens and respects the browser's reduced-motion preference.

## Featured projects

| Project | What it does | Technologies |
| --- | --- | --- |
| [CardWise](https://github.com/vaidyasen/cardWise) | Tracks credit card offers and helps users choose a card for a purchase. | Next.js, TypeScript, PostgreSQL, Prisma, Firebase |
| [Resume Platform](https://github.com/vaidyasen/resume-platform) | Builds and versions résumés with authentication and PDF export. | React, FastAPI, Redis, Docker, JWT |
| [Business Card Scanner](https://github.com/vaidyasen/business-app-scanner) | Scans, extracts, and organizes business card information on a mobile device. | React Native, Expo, OCR, local storage |
| [Financial Data Extraction](https://github.com/vaidyasen/financeExtractionTool) | Extracts structured company and financial data from news using an LLM. | Python, Streamlit, OpenAI API |

## Tech stack

The portfolio itself uses **React 18, JavaScript, and CSS**. Create React App provides the development server and build tooling. GitHub Actions builds the site and publishes it to GitHub Pages. The featured projects use their own stacks, listed above.

## Run locally

Use **Node.js 20** and npm; the deployment workflow uses Node 20.

```bash
git clone https://github.com/vaidyasen/my-portfolio.git
cd my-portfolio/client
npm ci
npm start
```

Open [http://127.0.0.1:3000/my-portfolio/](http://127.0.0.1:3000/my-portfolio/). The development server recompiles when you edit the source. The portfolio runs in the browser and does not require a backend or API credentials.

## Test and build

From the repository root, run the portfolio smoke test:

```bash
./run-tests.sh
```

From `client/`, check the source and create a production build:

```bash
npm run lint
npm run build
```

The build output is written to `client/build/`.

## Make it your own

| To change | Edit |
| --- | --- |
| Project titles, descriptions, links, and technology tags | The `projects` array in [`client/src/index.js`](client/src/index.js) |
| Profile and résumé links | `profiles` and `resumeUrl` in [`client/src/index.js`](client/src/index.js) |
| Introduction, about section, skills, and contact | The `skills` array and `App` content in [`client/src/index.js`](client/src/index.js) |
| Colors, layout, typography, and responsive styles | [`client/src/index.css`](client/src/index.css) |
| Page title and metadata | [`client/public/index.html`](client/public/index.html) |

## Deployment

The [GitHub Actions workflow](.github/workflows/deploy-pages.yml) installs dependencies, builds the portfolio, and deploys it to GitHub Pages when changes are pushed to `main`. In the repository's Pages settings, select **GitHub Actions** as the deployment source.

The `homepage` field in [`client/package.json`](client/package.json) sets the base path used by the production build. Update it if you deploy the site at a different URL.

## Troubleshooting

| Problem | What to try |
| --- | --- |
| Port 3000 is in use | Stop the process using it, or accept the development server's prompt to use another port and open the URL it prints. |
| Dependencies are missing or inconsistent | Run `npm ci` again from `client/` using Node.js 20. |
| The page loads without its assets after deployment | Check that `homepage` matches the deployed URL and rebuild the site. |
