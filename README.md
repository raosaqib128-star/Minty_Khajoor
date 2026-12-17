# Khajoor Mintz

A responsive presentation website for the proposed snack in the Fall 2026 IoBM entrepreneurship business plan.

## Present on Windows

1. Double-click **Start Website.bat** in the project folder.
2. The launcher opens [the local site](http://127.0.0.1:4173/) in the default browser. Keep the server window open while you present. Press **F11** for full screen in Edge or Chrome.
3. Press **Ctrl+C** in the server window or close the window to stop it.

**For a different laptop**, copy **Khajoor Mintz.html** to a USB drive and double-click it in Edge or Chrome. The single file includes the app, fonts, photographs and icons and works offline without installing anything. The launcher also uses it when Node.js or the local port is unavailable.

## Presentation guide

- Choose **Explore Our Product**. Use **View pouch label** to show the proposed ingredients and **View box details** for retailer pricing. Close either panel with the × button or Escape.
- Choose **Our Process** for the five planned steps. Scroll down for the proposed market and financial projections. The footer links directly to **Our Market** and **Business Plan**.
- Under **Year 1 Financial Projection**, choose any annual figure to see the corresponding quarter-by-quarter amounts. Closing cash shows the balance at each quarter end.
- **Our Impact** covers three Sustainable Development Goals and five first-year targets. **Our Team** shows the three founders and their roles.
- The **Contact** form checks the input and displays a demonstration response. The site has no message delivery, database, checkout or external analytics.

The AI-generated packaging images and label are concept mockups. Prices, costs, income and impact measures come from the business plan. Actual demand, yield, shelf life, storage conditions and applicable requirements still need validation.

## Development

Use Node.js 22.12+ or Node.js 24 with npm in the project folder. For a fresh checkout, run `npm ci` once. The installed dependencies in this workspace are ready to use.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server at http://127.0.0.1:5173/ |
| `npm run build` | Check TypeScript, build the static site in `dist/` and update `Khajoor Mintz.html` |
| `npm start` | Serve the compiled site on http://127.0.0.1:4173/ |
| `npm test` | Run Playwright in installed Microsoft Edge with the local server running in a separate window |

To use Chrome for tests in PowerShell, run `$env:BROWSER = 'chrome'` before `npm test`. Tests write screenshots to `tmp/checks/`. They cover section links, menus, both product dialogs, each chart metric, form validation, image and font loading, offline use, console errors and layout widths between 320 and 1920 pixels.

## Files

| File | Contents |
| --- | --- |
| `Start Website.bat`, `serve.cjs` | Windows launcher and loopback-only static server |
| `Khajoor Mintz.html`, `dist/` | Portable offline presentation and compiled site |
| `index.html`, `src/main.tsx` | Page metadata, entry point and section order |
| `src/Site.tsx`, `src/Artwork.tsx` | Navigation, hero, footer, contact form and original vector drawings |
| `src/Product.tsx` | Product story, cards, label, display box and planned process |
| `src/Plan.tsx` | Market, interactive forecast, SDG cards, targets and team |
| `src/styles.css` | Local typography, Tailwind, responsive layout and motion preferences |
| `public/palm.svg`, `public/images/` | Logo and four local WebP photographs |
| `PHOTOGRAPHY.md` | Final image prompts and asset locations |
| `package.json`, `package-lock.json`, `tsconfig.json`, `vite.config.ts`, `.gitignore` | Dependencies and project configuration |
| `scripts/offline.mjs`, `tests/presentation.mjs` | Portable build and browser checks |

Font and library notices are included in `dist/NOTICE.txt` and embedded in the offline HTML.
