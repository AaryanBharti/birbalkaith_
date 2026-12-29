# Birbal Kaith – Insurance Advisor Website

A lightweight, responsive static website. No login, backend, database, admin panel, or paid API is required.

## Included
- Responsive homepage and advisor profile
- Click-to-call, WhatsApp and email links
- All 33 pages from the supplied PDF exported as poster images
- Searchable poster gallery with full-screen preview and next/previous controls
- WhatsApp enquiry form (opens WhatsApp; does not store submissions)
- FAQ and clear product/illustration disclaimers

## Run locally
Open `index.html` in a browser, or run a local static server from this folder:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## Live site
- **Vercel:** https://birbalkaith-lic-advisor.vercel.app
- **GitHub:** https://github.com/AaryanBharti/birbalkaith_

## Deploy to Vercel
The site is deployed as the Vercel project `birbalkaith-lic-advisor` (static site, framework preset **Other**, no build command, no environment variables).

To deploy a new version from this folder:

```bash
vercel link --yes --project birbalkaith-lic-advisor
vercel deploy --prod --yes
```

To enable automatic deployments on every push, connect the project to the GitHub repository from the Vercel dashboard (Project → Settings → Git) using an account that has admin/write access to the repository.

## Update contact details
Search for `9736968800` and `sbkaith005@gmail.com` in `index.html` and `script.js` if details change. Phone links use the international India format `+91`.

## Content note
The supplied PDF has 33 pages; each page is retained as an image in `assets/posters/`. Poster labels are intentionally generic so the site does not guess product names, policy numbers, returns or availability from promotional artwork. Verify current product details against official LIC documents before advising customers.
