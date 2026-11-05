# Sagar Singh portfolio

A Next.js App Router conversion of `sample.html`. Portfolio copy, contact details, capability states, and project records are in `data.js`; the page is assembled in `components/Portfolio.jsx` from sections in `components/portfolio/`, and scroll interactions are in `lib/portfolio.js`.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Use `npm run build` and `npm start` for a production build.

The source HTML references local project screenshots, icons, and a résumé PDF that were not included in this folder. Project detail pages use the supplied cover-image URLs. The project brief opens the visitor's email app with the entered details; it does not send data to a server.
