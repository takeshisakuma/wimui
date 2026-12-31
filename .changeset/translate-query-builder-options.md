---
"wimui": patch
---

The sleep timer button of `Audio` and the fallback name of an untitled `Video` playlist item now follow the display language (they were always English). `QueryBuilder` takes `labels.andLabel`, `labels.orLabel` and `labels.notLabel`, so you can reword AND / OR / NOT (they stay AND / OR / NOT in every language by default). The tooltip of `Heatmap` shows the number without the untranslated word "Value:". A few rules of `Tabs` and `Lightbox` that sat outside `@layer component` are now inside it, so your own styles can override them.
