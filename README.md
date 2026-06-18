# Tongue Tied · A Day with Jack (2050)

An immersive, mobile-first scrollytelling website for a future-thinking public
policy competition — **The Future of Mother Tongue Language in Singapore's Youth, 2050**.

The audience follows *a day in the life of Jack*, a Singaporean student in 2050.
At the start they **choose a mother tongue** (华文 / Bahasa Melayu / தமிழ்) and
Jack's world is told in that language, with English captions throughout.

> **Status: complete — all 8 scenes built.**
> 1. Breakfast (bilingual chat) · 2. Assembly & the Pledge (the **official**
> National Pledge in the chosen language, line-by-line, with English caption) ·
> 3. Classroom reflection (tap-to-open workshop memories) · 4. Results
> (proficiency **levels**, no scores) · 5. Lunch (a drama in mother tongue) ·
> 6. Language Hub (**audience picks Jack's book**) · 7. Cultural Ambassador
> meeting (interactive **delegation prep board** — Mother Tongue is the headline
> deliverable) · 8. Calling Grandpa (typed payoff line + a reflection prompt).
>
> Framework: language chooser, scroll engine, time-of-day theming, sticky
> journey-map with sun-on-arc, persistent language toggle.

---

## Files

| File | What it is |
|------|------------|
| `index.html` | Page structure and inline SVG illustrations |
| `styles.css` | Design system, scene layouts, animations, responsive + reduced-motion |
| `app.js` | Language system, scroll/journey engine, dialogue + ring animations |
| `serve.ps1` | Tiny local preview server (Windows, no install needed) — **not** used in production |
| `TRANSLATIONS.md` | The mother-tongue phrases used, for a native speaker to verify |

There is **no build step** and **no dependencies** — it's plain HTML/CSS/JS.
(Google Fonts load over the internet; everything else is self-contained.)

---

## Preview it locally

Double-click `index.html` to open it in your browser — that's it.

Or, to serve it (closer to how it runs online), from this folder run in PowerShell:

```powershell
.\serve.ps1
```

then open <http://localhost:8125/>.

---

## Publish it on GitHub Pages

**Option A — all in the browser (no tools to install):**

1. Create a free account at <https://github.com> and click **New repository**.
   Name it e.g. `jack-2050`, set it **Public**, and create it.
2. On the repo page, click **Add file → Upload files**. Drag in
   `index.html`, `styles.css`, and `app.js` (you don't need `serve.ps1`,
   `README.md`, or `TRANSLATIONS.md`). Click **Commit changes**.
3. Go to **Settings → Pages**. Under *Build and deployment*, set
   **Source = Deploy from a branch**, **Branch = `main`**, folder **`/ (root)`**, Save.
4. Wait ~1 minute. Your live link appears at the top of that page:
   `https://<your-username>.github.io/jack-2050/`
5. Share that link — or turn it into a **QR code** (e.g. qr-code-generator.com)
   to put on your presentation slide so the audience can scan and follow along.

**Option B — with git installed:**

```bash
git init && git add index.html styles.css app.js
git commit -m "Day with Jack — 2050"
git branch -M main
git remote add origin https://github.com/<your-username>/jack-2050.git
git push -u origin main
# then enable Pages in Settings → Pages as in Option A step 3
```

---

## Editing content

- **All mother-tongue text** lives in the `T` object at the top of `app.js`
  (breakfast `b`, lunch `l`, pledge, artifacts, report, book titles, grandpa `g`).
  **English captions** are the `EN_B`, `EN_L`, `EN_G` arrays just below it.
- **Report card levels** are `data-level` (1–4) / `data-band` attributes on each
  `.ring` in `index.html`; the level scale is the `.report__scale` list.
- **The library books** (titles + Jack's reaction) are the `book*_title` keys in
  `T` and the `BOOK_REACT` array in `app.js`.
- **Map delegations** are the `data-note` attributes on each `.pin` in `index.html`.
- **Scene times / titles** for the journey map are the `SCENES` array in `app.js`.

See **`TRANSLATIONS.md`** for every mother-tongue phrase, laid out for a native
speaker to verify before the presentation.
