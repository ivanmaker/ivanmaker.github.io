# Portfolio redesign

Replace the root `index.html`, `styles.css`, and `script.js` in the existing portfolio repository with these files. The page is plain HTML/CSS/JavaScript and needs no build step.

The HTML keeps the existing paths under `assets/projects/` for the favicon, project screenshots, and résumé PDF. Keep that directory in the repository. If a screenshot is missing, its card shows a styled text fallback. If the résumé filename changes, update its link in `index.html`.

Winlock uses a native details control for its case study. The professional initiatives section has a collection reveal and a separate details control for each initiative. These controls work without JavaScript; the script handles the mobile menu, footer year, collection label, and missing-image fallback.

To preview locally from the site directory:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000/`.
