/**
 * data.js
 * -------
 * Static placeholder data used to populate the hero banner and movie rows.
 * All titles/images here are generic and generated locally — no real
 * Netflix titles, logos, or copyrighted artwork are used anywhere.
 */

const HERO_SLIDES = [
  {
    tag: "CLONE ORIGINAL",
    title: "Featured Original",
    meta: "2026 · 16+ · 3 Seasons",
    desc: "A fictional showcase title used purely to demonstrate the hero banner layout, gradient artwork, and call-to-action buttons of this portfolio project.",
    image: "assets/images/hero_1.jpg"
  },
  {
    tag: "NEW THIS WEEK",
    title: "New This Week",
    meta: "2026 · 13+ · Limited Series",
    desc: "Another placeholder hero slide, rotated automatically to demonstrate a simple carousel effect on the homepage banner.",
    image: "assets/images/hero_2.jpg"
  },
  {
    tag: "TOP PICK",
    title: "Top Pick For You",
    meta: "2025 · 18+ · Feature Film",
    desc: "A third placeholder hero slide showing how the banner content and background can be swapped dynamically with JavaScript.",
    image: "assets/images/hero_3.jpg"
  }
];

// Helper to quickly build a list of N poster objects starting at a given index
function buildPosterSet(count, startIndex = 1) {
  const set = [];
  for (let i = 0; i < count; i++) {
    const idx = ((startIndex + i - 1) % 28) + 1; // cycle through poster_01..poster_28
    set.push({
      title: `Title ${startIndex + i}`,
      image: `assets/images/poster_${String(idx).padStart(2, "0")}.jpg`
    });
  }
  return set;
}

const ROWS = {
  trending: buildPosterSet(14, 1),
  popular: buildPosterSet(14, 6),
  new: buildPosterSet(14, 11),
  picks: buildPosterSet(14, 3),
  continue: buildPosterSet(10, 9)
};
