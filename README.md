# FoodZero — Restaurant Website

A faithful, fully responsive implementation of the **FoodZero** Figma design, built with **Vite + React + Tailwind CSS** and animated with **Framer Motion**.

## Quick start

```bash
npm install
npm run dev
```

Then open **http://localhost:5173**.

Other scripts:

```bash
npm run build     # production build → dist/
npm run preview   # preview the production build on :5173
```

> Requires Node 18+ (developed on Node 22).

## Pages / routes

| Route          | Page                                                    |
| -------------- | ------------------------------------------------------- |
| `/`            | Home                                                    |
| `/menu`        | Menu                                                    |
| `/about`       | About                                                   |
| `/contact`     | Contact (full reservation form)                         |
| `/blogs`       | Blogs — switchable **1 Column / 2 Columns / Sidebar**   |
| `/coming-soon` | Coming Soon (live countdown)                            |

The blog layout is also reachable via query string, e.g. `/blogs?layout=sidebar`.

## Design system

Sampled directly from the Figma export:

| Token        | Value     | Use                              |
| ------------ | --------- | -------------------------------- |
| `forest`     | `#233100` | Hero / footer / primary dark     |
| `olive`      | `#5E6600` | Buttons, tags, accents           |
| `sage`       | `#ECEFE4` | Light section backgrounds        |

Type pairing: **Playfair Display** (display/serif) + **Jost** (body/sans).

All design tokens live in `tailwind.config.js`; global primitives (buttons, dotted rules, containers) in `src/index.css`.

## Structure

```
src/
  components/   Header, FullscreenNav, Footer, PageHero,
                ReservationForm, Reveal, Logo, Icons, Leaf
  pages/        Home, Menu, About, Contact, Blogs, ComingSoon
  data/site.js  All copy, menu items, posts, team, etc.
public/images/  Photography extracted from the design
```

## Notable details

- **Header** is transparent over hero sections and turns solid olive-green on scroll.
- **Fullscreen navigation** overlay with staggered reveal, submenu, contact panel, `Esc`/scroll-lock.
- **Reservation forms** (compact on Home, full on Contact) include inline validation and a confirmation message.
- **Newsletter** signup validates email and confirms.
- **Testimonials** slider and **Coming Soon** countdown are interactive.
- Scroll-reveal animations throughout via Framer Motion (respects reduced-motion).
- Hand-built SVG botanical line-art and feature icons — no icon font dependency.
- Fully responsive from 320px up.
