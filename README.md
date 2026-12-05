# Mohd Anas | Portfolio

Personal portfolio of **Mohd Anas**, a Data Analyst, Data Scientist and ML/AI Engineer.

**Live site:** https://anaschouhan001.github.io/portfolio2/

- Experience, projects, skills, education and a downloadable resume
- Dark theme by default, with a light-mode toggle
- Built with React and Vite, hosted on GitHub Pages

## Develop

```bash
npm install
npm run dev      # local preview with hot reload
npm run build    # production build into dist/
```

## Edit content

All text lives in `src/data.js` and `src/data-projects.js`. Set a project's `live` field to a URL and a
"Live Demo" button appears on its card.

Colours are CSS variables at the top of `src/styles.css`; change `--accent` to re-colour the site.

The resume PDF and profile photo are in `public/`.

## Deploy

GitHub Pages serves the `main` branch, which holds the built site (the contents of `dist/`).
The React source lives on the `source` branch. To publish a change: run `npm run build`, then
replace the files on `main` with the contents of `dist/`.
