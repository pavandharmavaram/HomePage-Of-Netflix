# Netflix Homepage Clone

A front-end-only clone of the Netflix homepage, built with **HTML, CSS, and vanilla JavaScript** as a portfolio project. No frameworks, no backend — just semantic markup, custom CSS, and DOM scripting.

**[Live Demo](#)** — replace with your GitHub Pages link after deploying.

![Preview](assets/images/hero_1.jpg)

## Features

- 🎬 Auto-rotating hero banner with fade transitions
- 🧭 Sticky navbar that changes background on scroll
- 📱 Fully responsive layout (desktop / tablet / mobile)
- 🍔 Slide-out hamburger menu on mobile
- 🎞️ Multiple horizontally-scrolling movie rows (drag-to-scroll + arrow buttons)
- ✨ Netflix-style hover animation on poster cards (scale up + info overlay)
- 🦶 Multi-column footer
- 🖼️ 100% original, locally-generated placeholder artwork (gradient posters) — no copyrighted images or real titles used

## Tech Stack

- HTML5
- CSS3 (Flexbox, Grid, custom properties, transitions)
- Vanilla JavaScript (ES6+, no libraries)

## Project Structure

```
netflix-homepage-clone/
├── index.html
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── data.js       # placeholder content for hero + rows
│   │   └── script.js     # navbar, menu, hero rotation, row scrolling
│   └── images/           # generated gradient poster/hero art
├── generate_posters.py   # optional script used to (re)generate placeholder art
└── README.md
```

## Getting Started

Clone the repo and open `index.html` directly in a browser — no build step or server required:

```bash
git clone https://github.com/<your-username>/netflix-homepage-clone.git
cd netflix-homepage-clone
open index.html   # or just double-click the file
```

For live-reload while developing, you can also serve it with any static server, e.g.:

```bash
npx serve .
```

## Regenerating Placeholder Art (optional)

The poster/hero images in `assets/images` were generated with a small Python script using Pillow:

```bash
pip install pillow
python3 generate_posters.py
```

Feel free to swap these out with your own royalty-free images.

## Disclaimer

This is an independent, non-commercial project built for learning and portfolio purposes only. It is **not affiliated with, endorsed by, or connected to Netflix, Inc.** "NETFLIX" is a registered trademark of Netflix, Inc. All artwork used here is original, generated placeholder content — no real titles, logos, or copyrighted images are included.

## License

MIT — feel free to fork and build on this for your own portfolio.
