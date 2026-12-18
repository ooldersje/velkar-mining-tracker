VELKAR INDUSTRIES — MINING TRACKER v0.4 (GitHub Pages PWA)

DEPLOY ON GITHUB
1. Create a repository named velkar-mining-tracker on GitHub (public if you use GitHub Free).
2. Extract the ZIP and upload all the files directly into the repository root.
   index.html, manifest.webmanifest, sw.js and both icons must be next to one another.
   .nojekyll is optional if your file manager hides it.
3. Commit the files to main.
4. In the repository's Settings > Pages, choose Deploy from a branch, main, / (root), Save.
5. When deployment finishes, open the Pages URL in Chrome or another PWA-capable browser.

INSTALL
Android / Chrome: Browser menu > Install app or Add to Home screen.
Desktop / Chrome or Edge: use the install icon in the address bar or the browser's install menu.
Open online at least once and wait for the offline cache to finish. Reopen online once,
then test airplane mode or offline use.

DATA
Your records are saved by the browser locally, not uploaded to GitHub or any server.
A GitHub Pages website and its public repository are accessible to others; do not
upload your database backup, screenshots containing private information, or secrets.
On GitHub Pages, apps on the same origin share browser storage; only host trusted apps.
Export a backup from the original standalone file and import it into the new PWA.
The PWA and local HTML file have different browser storage origins.
Backup regularly; removing site data, changing domain/browser/profile or uninstalling
may remove local records. The app does not synchronize between devices.

No backend, Cloudflare Worker, account system, external dependencies or build step.

EXPORTS
Dashboard > Export survey PDF: paginated report with totals and individual locations.
Dashboard > Export resource PNG: resource totals only, no individual location names or glyphs.
Both exports are generated locally. PDF pages are rendered images (text is not selectable).
