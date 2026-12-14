# Nitish Kumar's portfolio

A one-page site built with Next.js, Tailwind CSS and Motion. It needs no backend and no environment variables. Animations switch off for visitors who ask their device for reduced motion.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. Before you publish a change, check it with `npm run lint` and `npm run build`.

## Edit the content

All text and links are in [`content/site.ts`](content/site.ts). Edit that file only.

- Put `**double asterisks**` around a result to highlight it. Once per item is enough.
- Keep every fact the same as in the resume.

The site is dark only, with a slow animated background drawn in WebGL. It pauses when the tab is hidden and stays still for visitors who ask for reduced motion.

## Replace the resume

Save the new PDF over `public/Nitish_Kumar_Resume.pdf`, with the same file name. Then update `content/site.ts` to match it.

The PDF is public, so check it for a phone number or anything else you don't want online. Search engines are asked not to list it, but anyone with the link can open it.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New > Project** and import the repository. The default settings work.
3. If you add a custom domain, set `url` at the top of the `site` object in `content/site.ts`, for example `"https://example.com"`. Until then the site uses its Vercel address.

Vercel publishes again each time you push to the main branch.
