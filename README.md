# Ricky-Dev — Interactive macOS & iOS Portfolio

An interactive developer portfolio built with React, Vite, Tailwind CSS, Zustand, and GSAP. On desktop and tablet screens (`≥ 768px`), it runs as a draggable **macOS desktop environment**; on phones (`< 768px`), it switches seamlessly into a dedicated **iPhone (iOS) home screen and full-screen app layout** — both powered by a single shared data and state layer.

**Live preview:** [rickylambert87.github.io/MacOS-Portfolio](https://rickylambert87.github.io/MacOS-Portfolio/)  
**Repository:** [github.com/RickyLambert87/MacOS-Portfolio](https://github.com/RickyLambert87/MacOS-Portfolio)

![React 19](https://img.shields.io/badge/React-19.2-149eca?style=flat-square&logo=react&logoColor=white)
![Vite 7](https://img.shields.io/badge/Vite-7.2-646cff?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4.1-06b6d4?style=flat-square&logo=tailwindcss&logoColor=white)
![Zustand 5](https://img.shields.io/badge/Zustand-5.0-443e38?style=flat-square)
![GSAP 3](https://img.shields.io/badge/GSAP-3.13-88ce02?style=flat-square)

---

## Highlights

### Dual-Shell Apple Experience (Desktop + Mobile)
- **macOS Desktop (`≥ 768px`):** Live-updating menu bar clock, interactive variable-font welcome hero, draggable desktop project folders, magnifying Dock with active-app indicators, and header-draggable windows with viewport bounds and `Escape`-to-close keyboard support.
- **iPhone iOS Shell (`< 768px`):** Automatically switches via `useSyncExternalStore` (`useIsMobile`) into an iOS status bar + Dynamic Island pill, frosted-glass profile widget, 4-column squircle app grid, featured projects widget, 4-app glass Dock, and 7 full-screen touch-friendly iOS apps over a custom SVG iOS silk-wave wallpaper.

### Built-In Portfolio Apps
- **Portfolio, Games & Archive (Finder & iOS Files):** Browse 7 featured public apps (including **H-IDE**, **Relay**, **Gate 35**, **Parley**, **Jot**, **PATCHBAY**, and **Boutique Storefront**) with live previews and screenshots, a dedicated **Games** folder with 4 playable browser games (`Chess AI`, `Yahtzee.js`, `Snake.js`, `Av-a-Card-Go`), and an **Archive** of earlier GitHub builds.
- **Curriculum Vitae:** Razor-sharp native interactive CV reader on both Mac and iPhone paired with one-tap printable A4 PDF download (`Ricky-Lambert-CV.pdf`).
- **Coding Journey Slideshow (Safari / Articles):** Interactive 16-slide chronological showcase covering every public build from 2023 to today, with clickable arrows, auto-play, keyboard/swipe controls, and a thumbnail filmstrip.
- **Skills (Terminal):** Clean tech-stack overview styled as a desktop terminal and dark-mode iOS terminal.
- **Photos (Gallery):** Responsive photo grid with full-screen lightbox viewing and next/previous navigation on mobile.
- **Contact:** Executive Apple-style contact sheet with `manlikelam7@gmail.com` (direct `mailto:` + copy-to-clipboard), GitHub profile link, and an interactive quick-message Mail composer.

### Performance & Accessibility Engineering
- **On-Demand Lazy Loading:** All 8 desktop windows, the entire mobile `MobileShell`, and the `react-pdf` viewer are loaded lazily via `React.lazy()` and `<Suspense>` so visitors only download heavy features when opened.
- **Strategic Vendor Chunking:** Separate Rollup vendor chunks (`react-vendor`, `gsap-vendor`, `pdf-vendor`) keep the initial entry bundle lean (`~98 kB` gzipped for main app code; `~7.98 kB` gzipped for `MobileShell`; `125 kB` gzipped for `pdf-vendor` deferred until Resume opens).
- **Optimised Media:** Heavy raster images converted to WebP (`wallpaper.webp` is 28 KB) alongside a 3 KB retina-sharp SVG wallpaper for mobile.
- **Accessibility & Motion Safety:** Semantic button controls, focus-visible indicators, `≥ 44px` touch targets on mobile, safe-area inset support (`viewport-fit=cover`), and automatic `prefers-reduced-motion` handling across GSAP and CSS transitions.

---

## Tech Stack

| Layer | Technologies |
|---|---|
| **UI & Build** | React 19, Vite 7, Tailwind CSS 4 (`@tailwindcss/vite`) |
| **State Management** | Zustand 5 + Immer 11 |
| **Animation & Dragging** | GSAP 3 (`@gsap/react`, `Draggable`), GPU-only CSS transitions on mobile |
| **Document & Utilities** | `react-pdf` 10 (local `pdfjs-dist` worker), `lucide-react`, `dayjs`, `react-tooltip`, `clsx` |
| **Code Quality** | ESLint 9 (`eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`) |

---

## Project Structure

```text
public/
├── files/
│   └── resume.pdf            # Selectable, link-enabled A4 vector CV
├── icons/                    # Menu bar, sidebar, and social SVGs
└── images/                   # WebP photos, macOS/iOS icons, and wallpapers

src/
├── components/               # Desktop macOS UI (NavBar, Welcome, Home, dock, WindowControls)
├── constants/
│   └── index.js              # Single source of truth for projects, skills, posts, gallery & links
├── hoc/
│   └── WindowWrapper.jsx     # Desktop window focus, bounds, header drag & open animations
├── hooks/
│   └── useIsMobile.js        # Reactive < 768px viewport matcher (useSyncExternalStore)
├── mobile/                   # Lazy-loaded iPhone (iOS) shell
│   ├── MobileShell.jsx
│   ├── IOSStatusBar.jsx
│   ├── IOSHomeScreen.jsx
│   ├── IOSDock.jsx
│   ├── IOSAppSheet.jsx
│   └── apps/                 # Full-screen iOS views (Files, About, Terminal, Safari, Photos, Resume, Contact)
├── store/                    # Zustand stores (window.js, location.js)
├── windows/                  # Lazy-loaded desktop windows (Finder, Safari, Photos, Resume, Terminal, Contact, Text, Image)
├── App.jsx                   # Responsive desktop/mobile switcher
├── index.css                 # Tailwind v4 theme tokens, desktop window rules & mobile wallpaper
└── main.jsx                  # Application entry point
```

---

## Getting Started

### Prerequisites
- **Node.js 20+** and **npm**

### 1. Clone the repository

```bash
git clone https://github.com/RickyLambert87/MacOS-Portfolio.git
```

Downloads a local copy of the repository.

```bash
cd MacOS-Portfolio
```

Moves into the project folder.

### 2. Install dependencies

```bash
npm ci
```

Installs the exact locked package versions from `package-lock.json`.

### 3. Run the development server

```bash
npm run dev
```

Starts Vite locally (default `http://localhost:5173`). Resize the browser below `768px` (or enable Chrome/Safari Device Mode) to preview the iPhone (iOS) layout live.

---

## Available Scripts

```bash
npm run dev
```

Starts the local Vite development server with hot module reload.

```bash
npm run build
```

Builds the optimised production bundle into `dist/`.

```bash
npm run preview
```

Serves the production build locally to test chunk loading and assets.

```bash
npm run lint
```

Runs ESLint across all JavaScript and JSX files.

---

## Customising Content

- **Portfolio data:** Update projects, bio text, skills, articles, photos, and social links in `src/constants/index.js` — both the macOS desktop and iPhone views read from this single file.
- **CV / Resume:** Replace `public/files/resume.pdf` with your own PDF (standard single- or multi-page vector PDFs render cleanly via `react-pdf`).
- **Theme & Wallpapers:** Adjust fonts, breakpoints, and desktop/mobile wallpapers in `src/index.css` (`@theme` and `html, body` rules).

---

## Author

**Ricky Lambert** — Junior Full-Stack & Web3 Developer (United Kingdom)

- Live Portfolio: [rickylambert87.github.io/MacOS-Portfolio](https://rickylambert87.github.io/MacOS-Portfolio/)
- GitHub: [@RickyLambert87](https://github.com/RickyLambert87)
- Email: [manlikelam7@gmail.com](mailto:manlikelam7@gmail.com)
