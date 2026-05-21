# Obsidian Realty

A luxury real estate homepage — dark, editorial, and fully interactive.

## Features

- Full-bleed hero with real property photography
- Animated scroll-triggered stat counters
- Property grid with filter tabs (All / For Sale / For Lease / New)
- Expandable photo gallery strip (hover to expand)
- Featured listing section
- Team cards with grayscale-to-color hover
- Auto-rotating client testimonials
- Contact inquiry form
- Sticky nav with backdrop blur on scroll
- Gold scroll progress bar

## Stack

Plain HTML, CSS, and vanilla JavaScript — zero frameworks, zero dependencies.  
Photos from [Unsplash](https://unsplash.com). Swap in your own when going live.

## Getting Started

Just open the file in any browser:

```bash
open index.html
```

Or deploy instantly via [Netlify Drop](https://app.netlify.com/drop), [Vercel](https://vercel.com), or GitHub Pages.

## Swapping Photos

Search `images.unsplash.com` in `index.html` and replace each `src` with your own hosted image URLs.

## Customization

All colors live in CSS variables at the top of the style block:

```css
:root {
  --gold: #c9a84c;
  --obsidian: #0d0d10;
  --surface: #14141a;
  --surface2: #1c1c24;
  --border: #2a2a38;
  --white: #f5f2ec;
  --muted: #8a8898;
}
```

## License

MIT — free for personal and commercial use.
