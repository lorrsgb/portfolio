# Sophia Lorraine Banting — Portfolio

A warm, editorial-journal portfolio built with React, Vite, Tailwind CSS, and Framer Motion.

## Local development

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview
```

## Publish on GitHub Pages

This repository is already configured for GitHub Pages with the workflow in
`.github/workflows/deploy.yml`. Pushing to `main` (or `master`) builds the site
and publishes it automatically.

### One-time setup

1. Create a GitHub repository for this project, for example `portfolio`.
2. In the repository, open **Settings → Pages** and set **Source** to
   **GitHub Actions**.
3. Connect this folder to the new repository and push:

   ```bash
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git add .
   git commit -m "Deploy portfolio"
   git push -u origin main
   ```

4. Wait for the **Deploy portfolio to GitHub Pages** workflow to finish. The
   site will be available at:

   ```text
   https://<your-username>.github.io/<repo-name>/
   ```

   For example, a repository named `portfolio` under `lorrsgb` publishes to
   `https://lorrsgb.github.io/portfolio/`.

The workflow automatically sets Vite's base path to the repository name, so
images and CSS in `public/` keep working under the GitHub Pages sub-path.
