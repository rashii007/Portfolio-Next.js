# Rashid Khan — Portfolio

A dark, glassmorphic personal portfolio built with Next.js, Tailwind CSS, and TypeScript.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Build a static export

```bash
npm run build
```

The static site is generated in the `out/` folder — you can deploy this folder directly to **Vercel, Netlify, GitHub Pages, or any static host**.

## Deploy on Vercel (recommended, free)

1. Push this folder to a GitHub repository.
2. Go to vercel.com → New Project → import the repo.
3. Vercel auto-detects Next.js — click Deploy. Done in ~1 minute.

## Customize

- **Content**: edit `app/page.tsx` — all text, skills, and project data live in arrays at the top of the file.
- **Colors**: edit `tailwind.config.js` (the `teal`, `indigo`, and `ink` colors) and `app/globals.css`.
- **Contact links**: update the email, phone, LinkedIn, and GitHub links in the Contact section of `app/page.tsx`.
