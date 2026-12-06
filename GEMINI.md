# Portfolio Engineering Rules — Gautam Verma

## Tech Stack (Strict)
- Framework: React (Vite) + JavaScript (ES6+)
- Styling: Tailwind CSS + Lucide React + custom CSS variables
- 3D & Shaders: Three.js + WebGL + custom GLSL fragment shaders (raw Three.js classes mounted via refs—do NOT mix React re-renders into requestAnimationFrame loops)
- Motion: GSAP 3 + GSAP ScrollTrigger
- Browser APIs: HTML5 Canvas API, IntersectionObserver API, FileReader API, MediaRecorder API

## Design System
- Dual-Surface Editorial Theme: Gallery Light (`#F4F4F1`, ink `#0B0B0E`) alternating with Obsidian Studio Dark (`#0B0B0E`, ink `#F7F7F5`), accent Electric Indigo (`#6366F1`) and Emerald Status (`#10B981`).
- Typography: Expressive geometric display headlines paired with clean sans-serif body and monospace technical metadata (`JetBrains Mono` / `Space Grotesk` / `Inter`).
- Every section and footer MUST include `data-header-theme="light"` or `data-header-theme="dark"` for the scroll-aware adaptive header.

## Stability & Performance Guardrails
- ZERO blank-screen traps: Never set `opacity: 0` in static CSS on primary sections or headlines. Animate safely using GSAP `fromTo` inside `gsap.context()` with clean fallback visibility.
- WebGL lifecycle: Every Three.js controller class MUST implement `init()`, `resize()`, `pause()`, `resume()`, and `dispose()`. Pause rendering via `IntersectionObserver` when off-screen, cap `devicePixelRatio` at `2` (`1.5` on mobile), and provide a graceful 2D fallback on `webglcontextlost`.
- Centralized content: All personal details, links, skills, projects, and resume content MUST live exclusively in `src/data/portfolioConfig.js`.
- Verification: After every major feature milestone, run `npm run build` and fix all console, bundler, or shader compilation errors before finishing.