<<<<<<< HEAD
# Dear Raihana Mam ❤️ — A Special Tribute From Your Student

A museum-quality, production-grade static tribute website dedicated to Raihana Mam — a beloved teacher and a second mother. Created with respect, gratitude, and love by her student Zihad.

**Live site:** https://saidor98.github.io/Dear-Raihana-Mam/

---

## 📁 File Layout

```
Dear-Raihana-Mam/
├── index.html                      # Semantic HTML5 — all 8 sections + lightbox markup
├── README.md                       # This file
├── .github/workflows/deploy.yml    # GitHub Pages CI/CD
└── assets/
    ├── css/
    │   ├── tokens.css              # Design tokens (blush/navy themes, type scale)
    │   ├── base.css                # Reset, typography, layout utilities
    │   ├── components.css          # Header, drawer, lightbox, buttons, gallery
    │   └── print.css               # @media print — clean paginated output
    ├── img/
    │   └── gallery/                # Responsive webp/avif + SVG fallback images
    │       ├── portrait-1.webp
    │       ├── portrait-2.webp
    │       ├── tour-1.webp
    │       ├── tour-2.webp
    │       └── tour-3.webp
    └── js/
        ├── data.js                 # Single source of truth — all copy + gallery metadata
        ├── theme.js                # Theme persistence (blush/navy, localStorage)
        ├── gallery.js              # Responsive gallery + accessible lightbox
        ├── motion.js               # Scroll-progress + reveal animations
        └── main.js                 # Active section, drawer, print/PDF, anchor scroll
```

---

## 🎨 Design Tokens

| Token | Blush (default) | Navy |
|-------|----------------|------|
| `--bg-canvas` | `#FDECEF` | `#0B1726` |
| `--bg-surface` | `#FFFFFF` | `#132238` |
| `--ink-primary` | `#2B171E` | `#F5F1EA` |
| `--ink-heading` | `#4A2330` | `#FDECEF` |
| `--accent-gold` | `#B88E1A` | `#C9A227` |

Themes persist in `localStorage` under key `dear-rahana-theme`. Toggle via the header button. Falls back to `prefers-color-scheme`.

---

## 🚀 Deployment (GitHub Pages)

1. Push the `main` branch to `https://github.com/saidor98/Dear-Raihana-Mam.git`.
2. GitHub Actions runs `.github/workflows/deploy.yml` on every push to `main`.
3. In repository **Settings → Pages**, set the source to **GitHub Actions**.
4. The site deploys to `https://saidor98.github.io/Dear-Raihana-Mam/`.

### Manual Vercel / Netlify fallback

The site is pure static HTML/CSS/JS. Any static host works:
- **Vercel:** Import the repo, set build output to root directory (or none), deploy.
- **Netlify:** Connect the repo, set publish directory to `/`, deploy.

All paths are relative (no leading `/`), so project-page hosting under `/Dear-Raihana-Mam/` works without modification.

---

## 📋 Verification Checklist

Before every release, verify:

- [ ] **Console errors:** Open DevTools → Console — zero errors on load and navigation.
- [ ] **Relative paths:** All `href="assets/..."` and `src="assets/..."` use relative paths (no leading `/`).
- [ ] **Anchor links:** All 8 section IDs match nav links (`#welcome`, `#letter`, `#gallery`, `#social-science`, `#poem`, `#gratitude`, `#quotes`, `#closing`).
- [ ] **Theme toggle:** Blush ↔ Navy switches, persists in `localStorage`, no FOUC on reload.
- [ ] **Lightbox:** Esc closes, arrow keys navigate, focus trap works, backdrop click closes.
- [ ] **Mobile drawer:** Opens/closes, `inert` attribute toggles, 44px+ tap targets, zero horizontal overflow.
- [ ] **Print / PDF:** `@media print` hides nav/controls; clean paginated pages; attribution intact.
- [ ] **Images:** `loading="lazy"` on below-the-fold, explicit `width`/`height`, `onerror` SVG fallback.
- [ ] **Bengali copy:** Every Bengali word matches the design document verbatim.
- [ ] **Attribution:** "Made with Respect & Gratitude — By Zihad" appears in footer and closing section.
- [ ] **Responsive:** Verified at 390×844, 1280×800, and print preview.
- [ ] **Reduced motion:** `prefers-reduced-motion: reduce` disables reveals and transitions.

---

## 🖼️ Image Assets

The gallery references 5 images in `assets/img/gallery/`:

| File | Description | Orientation |
|------|-------------|-------------|
| `portrait-1.webp` | Portrait of Raihana Mam | portrait |
| `portrait-2.webp` | Hijab portrait of Raihana Mam | hijab |
| `tour-1.webp` | Group photo at Kuakata sea beach | portrait |
| `tour-2.webp` | Memories with dear students | portrait |
| `tour-3.webp` | A memorable moment with Raihana Mam | niqab |

All images use `loading="lazy"`, explicit `width`/`height`, and `onerror` → SVG monogram fallback so missing files never break layout. Real photos should be supplied as responsive WebP/AVIF with explicit dimensions. If no source photos are available, the SVG fallback renders a tasteful monogram placeholder.

---

## 🙏 Attribution

Made with Respect & Gratitude — By Zihad

---

*Built as a static, zero-dependency tribute. No frameworks, no build step required — just HTML, CSS, and JavaScript.*
=======
# Dear-Raihana-Mam
>>>>>>> 940d6e296556ed392a059a8216d2a1da1b138d01
