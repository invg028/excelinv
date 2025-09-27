# PDF → Excel Pro (Next.js + TypeScript, OCR) — Bundled pdfjs worker

**Perbaikan error**: "Setting up fake worker failed" karena worker dari CDN diblokir/CORS.
Solusi: bundle `pdf.worker.min.mjs` via webpack rule dan import sebagai same-origin asset.

## Pakai
1) `npm i`
2) `npm run dev`
3) http://localhost:3000

## Deploy
Commit semua isi ke root repo → Import di Vercel → Deploy (`next build`).
