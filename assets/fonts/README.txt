Pricedown Font Placement Instructions
====================================

This project references `pricedown.ttf` via `@font-face` in `css/style.css`:

  @font-face {
    font-family: 'Pricedown';
    src: url('../assets/fonts/pricedown.ttf') format('truetype');
    font-display: swap;
  }

To enable the authentic Pricedown typeface:
1. Obtain a properly licensed copy of `pricedown.ttf` (e.g., from Typodermic Fonts / Ray Larabie or your licensed font library).
2. Save the file directly into this folder as:
   `assets/fonts/pricedown.ttf`
3. Reload any page—all major headlines, section titles, and GTA-style badges will automatically render in Pricedown, while body copy and forms remain in Plus Jakarta Sans.

Until `pricedown.ttf` is added, the stylesheet gracefully falls back to `'Bebas Neue'`, `'Syne'`, and `sans-serif`.
