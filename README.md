# SAM GRAPHICS — React portfolio

A responsive, single-page portfolio for Samuel Ayele, adapted from the supplied 11-page PDF and styled with the deep-purple / violet / magenta brand palette. Built with React + Vite and ready for Vercel.

## Run locally

```bash
npm install
npm run dev
```

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel choose **Add New → Project** and import the repository.
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
4. Deploy. No environment variables are needed for the default local-image setup.

## Optional Vercel Blob storage

The portfolio works immediately with the included images in `public/portfolio`. To move those image assets to Vercel Blob:

1. Create a Blob store in the Vercel project Storage tab.
2. Add the store's `BLOB_READ_WRITE_TOKEN` to the project environment (and locally to `.env` when testing).
3. Run `npm run build:blob` locally or configure the Vercel build command to `npm run build:blob` after the token is available.

The upload script sends the eleven exported portfolio page images to Blob and writes their public URLs into `src/data/blob-assets.json`; the app automatically uses those URLs. Keep the token private and never commit it.

## Update portfolio content

- Edit name, contact details, categories and descriptions in `src/data/portfolio.js`.
- Replace or add image files in `public/portfolio`.
- The PDF pages are included as high-resolution JPGs: cover, nine project-category boards and software/contact page.

## Notes

- Contact information and the displayed skills are transcribed from the supplied PDF.
- Project category boards preserve the artwork as presented in the PDF; they are opened in a larger preview when selected.
