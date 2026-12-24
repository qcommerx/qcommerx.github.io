# QCommerx — www.qcommerx.com.br

> Website institucional da QCommerx, hospedado no GitHub Pages com domínio customizado.

[![Deploy to GitHub Pages](https://github.com/qcommerx/qcommerx.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/qcommerx/qcommerx.github.io/actions/workflows/deploy.yml)

---

## 🛠 Tech Stack

| | |
|---|---|
| **Framework** | [Vue 3](https://vuejs.org/) + Composition API |
| **Build tool** | [Vite 7](https://vitejs.dev/) |
| **Styling** | [Tailwind CSS 3](https://tailwindcss.com/) |
| **Routing** | [Vue Router 4](https://router.vuejs.org/) |
| **Deploy** | GitHub Actions → GitHub Pages |

---

## 📁 Project Structure

```
├── src/
│   ├── main.js                  # App entry + Vue Router setup
│   ├── App.vue                  # Root component
│   ├── style.css                # Tailwind + global styles
│   ├── composables/
│   │   └── useMeta.js           # SEO / Open Graph meta tag manager
│   ├── views/
│   │   ├── HomeView.vue         # Homepage
│   │   └── FaqView.vue          # FAQ page
│   └── components/
│       ├── AppNavbar.vue        # Responsive navbar
│       ├── AppFooter.vue        # Footer
│       └── FaqAccordion.vue     # Animated accordion
├── public/
│   ├── assets/img/              # Brand images & favicons
│   ├── 404.html                 # GitHub Pages SPA fallback
│   ├── CNAME                    # Custom domain (www.qcommerx.com.br)
│   ├── robots.txt
│   ├── sitemap.xml
│   ├── manifest.json
│   └── .well-known/security.txt
│
│   Build: dist/faq/index.html é gerado a partir de dist/index.html
│   para /faq responder HTTP 200 no GitHub Pages.
├── index.html                   # Vite entry point + base SEO meta
├── tailwind.config.js           # Brand color tokens
├── vite.config.js
├── design_system.md             # Color palette, typography & breakpoints
└── .github/workflows/
    └── deploy.yml               # Auto-build & deploy on push to master
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm

### Install & Run

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
# → http://localhost:5173/

# Production build
npm run build

# Preview production build locally
npm run preview
```

---

## 🎨 Design System

Brand colors, typography, responsive breakpoints and Tailwind config are all documented in [`design_system.md`](./design_system.md).

| Token | Hex | Usage |
|---|---|---|
| `brand-primary` | `#333309` | CTA section backgrounds |
| `brand-secondary` | `#F7B600` | Accent color, buttons |
| `bg-base` | `#222222` | Page background |
| `bg-surface` | `#2A2A2A` | Cards / elevated surfaces |

**Font:** [Raleway](https://fonts.google.com/specimen/Raleway) — weights 300, 400, 600, 700, 800

---

## 🌐 SEO

Each page manages its own meta tags via the `useMeta` composable:
- Standard SEO (title, description, keywords, canonical)
- Open Graph — Facebook, WhatsApp, LinkedIn, Instagram
- Twitter / X cards
- Brazilian market targeting (`geo.region: BR`, `hreflang: pt-BR`, `og:locale: pt_BR`)
- Schema.org structured data (JSON-LD)

---

## 📦 Deploy

Pushes to `master` automatically trigger a GitHub Actions build and deploy to GitHub Pages.

> **Note:** Make sure GitHub Pages source is set to **"GitHub Actions"** in repo Settings → Pages.

---

## 📄 Pages

| Route | Description |
|---|---|
| `/` | Homepage — hero, Bento Grid, mini-diagnóstico, FAQ inline (`/#faq`) e CTA da 2ª edição |
| `/faq` | Página completa de FAQ (HTTP 200 via `dist/faq/index.html`) |

---

## 📝 License

Copyright © 2024 QCommerx. All rights reserved.
