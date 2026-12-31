---
"wimui": patch
---

`QueryBuilder`'s AND / OR / NOT, the sleep timer button of `Audio`, and the fallback name of an untitled `Video` playlist item now follow the display language (they were always English). `QueryBuilder` also takes `labels.andLabel`, `labels.orLabel` and `labels.notLabel`. The tooltip of `Heatmap` shows the number without the untranslated word "Value:". A few rules of `Tabs` and `Lightbox` that sat outside `@layer component` are now inside it, so your own styles can override them.
