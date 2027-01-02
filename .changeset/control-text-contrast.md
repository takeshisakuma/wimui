---
"wimui": patch
---

Ghost and outline `Button` text stays readable with a bright primary color. With the `bold` preset in the light theme, this red text on the page background had a contrast of 4.23:1, below the WCAG AA minimum of 4.5:1. The text color now has a brightness limit, which brings it to 5.23:1. The default theme does not change. The `soft` preset's button text becomes slightly darker.
