# Sana Nahvi: Portfolio

Source code for my personal academic website: **https://snnahvi.github.io**

I'm an M.S. student in Human-Centered Computing at UMBC. My research focuses on HCI, aging in place, and accessible, participatory design.

## About the site

- Built with React and Vite, published with GitHub Pages
- Designed for accessibility (WCAG 2.2 AA): light, dark, and reading themes, adjustable text size, high contrast, and reduced motion
- Works on phones, tablets, and computers, and prints cleanly

## Where the content lives

| What | File |
| --- | --- |
| Name, links, bio, research areas | `src/content/profile.js` |
| Academic journey | `src/content/journey.js` |
| Project cards | `src/content/projects.js` |
| Project pages | `src/content/projects/*.md` |
| Publications | `src/content/publications.js` |
| Teaching, awards, experience, news | `src/content/experience.js` |
| Colors and fonts | `src/styles/tokens.css` |

## Run it locally

```
npm install
npm run dev
```

Every push to `main` builds and publishes the site through `.github/workflows/deploy.yml`.
