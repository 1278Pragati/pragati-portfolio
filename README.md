# Pragati — Personal Editorial Developer Portfolio

A zero-dependency, art-directed static portfolio inspired by independent magazines, Japanese editorial layouts, and personal notebooks.

## Structure

```
pragati-portfolio/
├── index.html                    # Main magazine portfolio spread
├── projects/
│   ├── truelabel-ai.html         # Dedicated case study: TrueLabel AI
│   ├── spend-trace.html          # Dedicated case study: Spend Trace
│   └── campus-errands.html       # Dedicated case study: Campus Errands
├── styles/
│   ├── tokens.css                # Warm cream + cobalt, tomato, butter, lavender tokens
│   ├── base.css                  # Editorial chrome, nav, footer, buttons, motion rules
│   ├── home.css                  # Hero cover, editor's note, journey, toolbox, experience
│   └── projects.css              # Bespoke project spreads & case-study layouts
├── scripts/
│   ├── site-config.js            # Single place to configure email, links & resume PDF
│   ├── main.js                   # Nav drawer, reveals, placeholder hydration, toasts
│   └── showcases.js              # Interactive label decoder, receipt pipeline & campus map
└── assets/
    ├── favicon.svg
    ├── og-cover.svg
    └── README-assets.md
```

## Quick Customization (No Hunting Through HTML)

Open `scripts/site-config.js` and fill in your real details:
- `email` (and flip `emailIsPlaceholder` to `false`)
- `linkedinUrl`
- `githubUrl`
- Drop your resume into `assets/resume.pdf` and set `resumeAvailable: true`
- Fill in each project's `githubUrl` and `liveUrl`

Every link across `index.html` and all three pages in `projects/` updates automatically.

## Run Locally

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.
