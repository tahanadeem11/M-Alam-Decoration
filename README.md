# M-Alam-decoration

Website for **M Alam Decoration** — wedding, mehndi and party décor shop, Shop No 26, Main Bazar, Gujar Khan.

Static multi-page site (HTML/CSS/JS). Pages: Home, Services (5 service pages), Gallery, About, Contact.

## Edit
- Text, phone, address, FAQs, social links: `content.cjs`
- Product photos: `photos/<category>/1.jpg, 2.jpg …`
- Then rebuild: `npm install` once, then `npm run build` (regenerates images, colour variants, logo, HTML)

## Run locally
```
npm start
```
Open http://localhost:5188/index.html

## Deploy (Vercel)
The generated site is committed, so Vercel needs no build step. Import the repo in Vercel, keep the defaults
(`vercel.json` sets the framework to "Other" and the output directory to the repo root), and deploy.
After you have a domain, set `siteUrl` in `content.cjs`, run `npm run build` and push again to enable the sitemap and canonical links.
