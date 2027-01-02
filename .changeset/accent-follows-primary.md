---
"wimui": minor
---

Accent text and icons now follow `--wim-color-primary`. `--wim-color-text-accent` used to be a fixed blue, so the active tab, spinners, step icons, subtle badges and other accents stayed blue with the `soft` and `bold` presets, or when you set your own primary color. It is now derived from the primary color: darker in the light theme and lighter in the dark theme, so it stays readable. `--wim-color-primary-fill` (the light theme's line chart dots) and `--wim-color-primary-muted` follow the primary color too.

With the default theme, accent text changes very slightly in light and becomes a little lighter in dark. To keep the previous blue, set `--wim-color-text-accent` to `#04436e` (light) and `#97cbe0` (dark).
