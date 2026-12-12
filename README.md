# ATECH Website — Layer 1 (Frontend)

Institutional landing page for ATECH, a technology and AI company. Features a product catalog, free and paid ebooks, and redirects to external products. Built as a static site with no backend dependency.

## Folder Structure

```
atech-site/
├── frontend/
│   ├── index.html          — Home page (hero, offerings, CTA, footer)
│   ├── produtos.html       — Products catalog with category filtering
│   ├── contato.html        — Contact page with info + form
│   ├── css/
│   │   ├── main.css        — Base styles, layout, typography, responsive
│   │   ├── animations.css  — Fade-in, glow, hover transitions
│   └── js/
│       ├── main.js         — Scroll observer, navbar, mobile menu, filters
│       └── neural-bg.js    — Canvas neural network background animation
└── README.md
```

## How to Run

Just open `frontend/index.html` in any modern browser. No server or build step required.

```
open frontend/index.html        # macOS
start frontend/index.html       # Windows
xdg-open frontend/index.html    # Linux
```

## Pending (Future Layers)

- **Layer 2** — Backend integration (contact form submission, CMS)
- **Layer 3** — Real product links (Hotmart, Kiwify, external platforms)
- **Layer 4** — Blog, testimonials, analytics

## Color Palette

| Token          | Value                    | Usage                        |
|----------------|--------------------------|------------------------------|
| `--color-bg-deep`  | `#0F2F2A`              | Main background              |
| `--color-bg-base`  | `#1F5C4E`              | Interface base               |
| `--color-accent`   | `#6FAF9F`              | Highlights, hover, brand     |
| `--color-white`    | `#F5F5F5`              | Main text                    |
| `--color-gray`     | `#D9D9D9`              | Borders, secondary text      |
| `--color-glow`     | `rgba(111,175,159,0.15)` | Glow effects               |

## Typography

- **Headings:** [Syne](https://fonts.google.com/specimen/Syne) — bold, tight letter-spacing
- **Body:** [DM Sans](https://fonts.google.com/specimen/DM+Sans) — weight 400, line-height 1.7

## Technologies Used

- HTML5 (semantic, accessible)
- CSS3 (custom properties, grid, flexbox, media queries)
- Vanilla JavaScript (ES6+, no frameworks)
- HTML5 Canvas (neural background animation)
- SVG (inline icons and illustrations)
- Intersection Observer API (scroll animations)
