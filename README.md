# Ritik Vaidyasen — Portfolio

A focused, single-page software engineering portfolio built with React and deployed on GitHub Pages.

## What is included

- Short professional introduction
- Four selected projects with concise descriptions
- Current role, education, and core technical skills
- Direct links to GitHub, LinkedIn, LeetCode, and email
- Responsive layout with accessible reduced-motion support

## Local development

```bash
cd client
npm ci
npm start
```

Open [http://127.0.0.1:3000/my-portfolio/](http://127.0.0.1:3000/my-portfolio/). The portfolio runs entirely in the browser, and the development server picks up edits automatically.

Run the portfolio smoke test from the repository root with `./run-tests.sh`.

Create a production build with:

```bash
cd client
npm run build
```

## Deployment

The workflow at `.github/workflows/deploy-pages.yml` builds the React app and deploys it to GitHub Pages whenever a change reaches `main`.

In the repository settings, choose **GitHub Actions** as the Pages source. The site will then be available at:

`https://vaidyasen.github.io/my-portfolio/`

## Project structure

The React entry point and portfolio content live in `client/src/index.js`. Styles are in `client/src/index.css`.
