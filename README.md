# EkoNeko — website starter

A minimal, responsive React + Vite website with a small Three.js / React Three Fiber 3D cat-orb, gentle CSS butterfly motion, and editorial science sections. Built from a clean starter project.

## Before you begin

Install **Node.js LTS** from https://nodejs.org/ . After installing, close and reopen your terminal.

## Run on Windows (step by step)

1. Extract `ekoneko-starter.zip` to a folder you can easily find, such as `Documents\ekoneko`.
2. Open that extracted `ekoneko-starter` folder in VS Code (`File → Open Folder`).
3. In VS Code, choose `Terminal → New Terminal`.
4. Check the terminal path ends in `ekoneko-starter`. If not, use `cd` to enter that folder.
5. Install dependencies:

   ```bash
   npm install
   ```

6. Start the local website:

   ```bash
   npm run dev
   ```

7. Vite will show a local URL, usually `http://localhost:5173/`. Ctrl+click it, or copy it into your browser.
8. Keep the terminal open while developing. To stop the server, press `Ctrl+C`.

## Make a production build

When you want to check that the website compiles:

```bash
npm run build
```

The finished static site is created in the `dist` folder. To preview that build locally:

```bash
npm run preview
```

## Where to edit things

- `src/App.jsx` — website content, sections, and the 3D scene.
- `src/styles.css` — colors, layout, typography, responsiveness, and animations.
- `index.html` — browser title and metadata.

## First edits to make

1. In `src/App.jsx`, search for `hello@ekoneko.example` and replace it with an email address you want visitors to use, or remove the contact button until you have one.
2. Update the copy so it exactly reflects what your current prototype has been tested to do. The sensing section is intentionally described as a concept, not as a validated detector.
3. If you want to use custom artwork, put image assets in `public/` and reference them with paths such as `/cat-illustration.png`.
4. Fonts are loaded from Google Fonts, so those fonts need an internet connection. The page has fallback fonts if they cannot load.

## Troubleshooting

- **`ENOENT ... package.json`**: your terminal is in the wrong folder, or you extracted the ZIP one folder deeper than expected. Run `dir` in PowerShell and check that `package.json` appears in the listing.
- **`npm` is not recognized**: install Node.js LTS, restart VS Code, then run `node -v` and `npm -v`.
- **Port already in use**: Vite usually offers another port automatically. Use the URL printed in the terminal.
- **Blank page**: check the VS Code terminal and browser developer console for the first error. Share that error text to debug it.

## Design notes

Palette inspired by the mood board: deep teal `#0B272A`, forest teal `#244747`, soft teal `#3F7373`, mist `#A8BDBF`, pale blue `#C5D7D9`, and ivory `#F2F1F0`. The 3D cat is procedural geometry, so the starter does not rely on a downloaded 3D model.
