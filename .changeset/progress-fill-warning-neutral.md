---
"wimui": patch
---

Progress colors are easier to see. This affects `Progress`, `ProgressRing`, `ScrollProgress`, `UsageMeter` and `PasswordStrength`.

- The `neutral` bar of `Progress` had the same color as the rest of the track, so the progress could not be seen at all. It is now a visible gray, in both themes. `neutral` in `ProgressRing` and `ScrollProgress` uses the same gray.
- In the light theme, `warning` is a darker orange (`#d15500`). Its contrast against the track goes from 2.32:1 to 3.85:1. Other warning colors do not change.
- `PasswordStrength` uses the same colors, for both the filled bars and the empty ones. The filled bars now stand out from the empty ones by at least 3:1. Before, "Strong" was 1.36:1 in the dark theme, and "Fair" was 1.47:1 in the light theme. The bars also stay visible in forced colors (Windows contrast themes), where they used to disappear.

To change these colors, set `--wim-comp-progress-fill-warning` or `--wim-comp-progress-fill-neutral`.
