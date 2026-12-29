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

## Deploy to Vercel
1. Upload this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Framework preset: **Other**.
4. Build command: leave blank. Output directory: `.` (or leave the default static setting).
5. Deploy. No environment variables are required.

## Update contact details
Search for `9736968800` and `sbkaith005@gmail.com` in `index.html` and `script.js` if details change. Phone links use the international India format `+91`.

## Content note
The supplied PDF has 33 pages; each page is retained as an image in `assets/posters/`. Poster labels are intentionally generic so the site does not guess product names, policy numbers, returns or availability from promotional artwork. Verify current product details against official LIC documents before advising customers.
