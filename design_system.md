# QCommerx Design System
> Reference document for the Vue 3 + Tailwind CSS migration of www.qcommerx.com.br

---

## 🎨 Color Palette

All colors extracted from the existing Bootstrap site CSS variables.

### Brand Colors

| Token Name | Hex | RGB | Usage |
|---|---|---|---|
| `brand-primary` | `#333309` | `51, 51, 9` | CTA sections background, primary buttons bg |
| `brand-secondary` | `#F7B600` | `247, 182, 0` | Accent, secondary buttons, highlights, underlines |
| `brand-dark` | `#333333` | `51, 51, 51` | Dark UI elements |

### Background Colors

| Token Name | Hex | RGB | Usage |
|---|---|---|---|
| `bg-base` | `#222222` | `34, 34, 34` | Main page background (dark mode) |
| `bg-surface` | `#2A2A2A` | `42, 42, 42` | Cards, elevated surfaces |
| `bg-primary-section` | `#333309` | `51, 51, 9` | Banner/CTA sections |

### Text Colors

| Token Name | Hex | RGB | Usage |
|---|---|---|---|
| `text-base` | `#E8E8E8` | `232, 232, 232` | Default body text |
| `text-muted` | `#9CA3AF` | `156, 163, 175` | Secondary/muted text (mapped to Tailwind `gray-400`) |
| `text-white` | `#FFFFFF` | `255, 255, 255` | Text on dark/primary backgrounds |
| `text-accent` | `#F7B600` | `247, 182, 0` | Highlighted text, section headings in CTA |

### Theme Color (Browser UI)

| Token Name | Hex | Usage |
|---|---|---|
| `theme-color` | `#F7B600` | Mobile browser address bar tint (matches brand secondary yellow) |

---

## 🖋 Typography

### Font Family
- **Primary Font:** `Raleway` (Google Fonts)
- **Weights used:** 300, 400, 600, 700, 800
- **Fallback:** `sans-serif`

### Google Fonts Import URL
```
https://fonts.googleapis.com/css?family=Raleway:300italic,400italic,600italic,700italic,800italic,400,300,600,700,800&display=swap
```

### Font Scale (mapped to Tailwind)

| Usage | Tailwind Class | Size |
|---|---|---|
| Hero headline | `text-4xl` / `text-5xl` | 2.25rem / 3rem |
| Section heading | `text-3xl` | 1.875rem |
| Card heading | `text-xl` | 1.25rem |
| Body text | `text-base` / `text-lg` | 1rem / 1.125rem |
| Muted/secondary | `text-sm` | 0.875rem |

---

## 📐 Responsive Breakpoints

Using Tailwind's default breakpoint system (mobile-first):

| Breakpoint | Prefix | Min Width | Device target |
|---|---|---|---|
| Mobile (default) | *(none)* | `0px` | Phones < 640px |
| Small | `sm:` | `640px` | Large phones |
| Medium | `md:` | `768px` | Tablets |
| Large | `lg:` | `1024px` | Laptops / small desktops |
| Extra Large | `xl:` | `1280px` | Desktops |
| 2X Large | `2xl:` | `1536px` | Large monitors |

### Mobile-first Rules
- Stack columns vertically on mobile, side-by-side on `md:` and above
- Navbar collapses into hamburger on mobile (below `md:`)
- Hero text centered on mobile, left-aligned on `md:`
- Images use `w-full` on mobile, constrained width on `lg:`

---

## 🧩 Tailwind Config (`tailwind.config.js`)

```js
// tailwind.config.js
import { defineConfig } from 'tailwindcss'

export default {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          primary:   '#333309',  // Dark olive — CTA backgrounds
          secondary: '#F7B600',  // Golden yellow — accents & buttons
          dark:      '#333333',  // Dark gray — UI elements
        },
        bg: {
          base:    '#222222',    // Page background
          surface: '#2A2A2A',   // Cards / elevated surfaces
        },
        text: {
          base:   '#E8E8E8',    // Default body text
          accent: '#F7B600',    // Highlighted / CTA text
        },
        theme: {
          chrome: '#F7B600',    // Mobile browser bar color (brand secondary yellow)
        },
      },
      fontFamily: {
        sans: ['Raleway', 'sans-serif'],
      },
      fontWeight: {
        light:      300,
        normal:     400,
        semibold:   600,
        bold:       700,
        extrabold:  800,
      },
    },
  },
  plugins: [],
}
```

---

## 🖼 Assets Inventory

| File | Path | Usage |
|---|---|---|
| Logo (SVG) | `assets/img/logo-inverse.svg` | Navbar logo (247×76px) |
| Hero banner | `assets/img/banner.webp` | Hero section image |
| E-book cover | `assets/img/ebook-cover.jpg` / `ebook-cover.webp` | 2ª edição cover (hero + OG image) |
| Favicon 16px | `assets/img/favicon-16x16.png` | Browser favicon |
| Favicon 32px | `assets/img/favicon-32x32.png` | Browser favicon |
| App icon 180px | `assets/img/180.png` | Apple touch icon |
| App icon 196px | `assets/img/196.png` | Android icon |
| App icon 512px | `assets/img/512.png` | PWA splash / OG image |

---

## 📄 Pages & Components Map

| Page | Route | Components needed |
|---|---|---|
| Home | `/` | `Navbar`, `HeroSection`, `FeaturesGrid`, `CtaBanner`, `FaqAccordion`, `CtaFooterBanner`, `Footer` |
| FAQ | `/faq` | `Navbar`, `FaqAccordion`, `Footer` |

---

## 🌐 SEO / Meta

| Field | Value |
|---|---|
| Language | `pt-BR` |
| Canonical domain | `https://www.qcommerx.com.br` |
| OG Image | `assets/img/ebook-cover.jpg` |
| Twitter card type | `summary_large_image` |
| Theme color | `#F7B600` |
| Web Manifest | `manifest.json` |

---

## ✅ Color Usage Quick Reference

```
Page background          → bg-[#222222]   (bg-base)
Cards / surfaces         → bg-[#2A2A2A]   (bg-surface)
CTA / banner sections    → bg-[#333309]   (brand-primary)
Primary buttons hover    → bg-[#3d3d0a]   (brand-primary darkened ~5%)
Secondary / accent color → bg-[#F7B600]   (brand-secondary)
Secondary button hover   → bg-[#d9a200]   (brand-secondary darkened ~10%)
Default body text        → text-[#E8E8E8] (text-base)
Muted text               → text-gray-400
Accent text / headings   → text-[#F7B600] (text-accent)
White text on CTA        → text-white
```
