---
"wimui": patch
---

Remove 298 built-in translation strings that no component used (`common`, `components`, `data-display` and `form` namespaces, in all three languages). Components show the same text as before. If your app reads one of these keys from the built-in resources, add the string to your own.
