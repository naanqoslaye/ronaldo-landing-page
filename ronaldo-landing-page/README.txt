CR7 — THE RELENTLESS
A responsive, interactive, fan-made Cristiano Ronaldo tribute web experience.

HOW TO RUN
1. Open the `ronaldo-landing-page` folder in Visual Studio Code.
2. Open `index.html` directly in your browser, or run a local server:
   - VS Code extension "Live Server" (right-click `index.html` -> "Open with Live Server"), OR
   - `npx serve .` / `python -m http.server 8080`

FILES
- index.html: semantic page structure, interactive sections, and accessible modal dossier
- style.css: editorial design system, marquee & scroll animations, responsive layouts
- script.js: timeline switcher, animated stat counters, career era explorer, mindset selector,
  filterable moment dossiers, interactive SIUUU counter, and localStorage Fan Tribute Wall
- assets/favicon.svg: custom CR7. vector favicon
- assets/hero-stadium.jpg: dark-editorial floodlit stadium visual
- assets/madeira-pitch.jpg: twilight coastal Madeira football pitch visual
- assets/mindset-tunnel.jpg: dark concrete players' tunnel visual

FEATURES
- Sticky frosted-glass header with scroll progress indicator, active section spy, and section rail
- Interactive Hero with subtle parallax and persistent SIUUU! cheer counter
- Infinite marquee ticker (pauses on hover, honors prefers-reduced-motion)
- Interactive 7-chapter Journey Timeline synced with the Madeira story card
- Animated Legacy stat counters & interactive Career Era Record Explorer (All-Time, Man United,
  Real Madrid, Juventus, Portugal, Al-Nassr)
- Interactive Mindset Pillars synced with curated tunnel quote cards
- Filterable 6-card Iconic Moments grid with keyboard-accessible Chapter Dossier Modal
- Persistent Fan Tribute Wall & live Community Era Poll powered by localStorage

NOTES
- This project is fan-made and is not affiliated with Cristiano Ronaldo.
- Fonts load from Google Fonts (`Barlow Condensed` and `Inter`).
