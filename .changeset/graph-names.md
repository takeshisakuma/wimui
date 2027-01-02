---
"wimui": patch
---

Screen readers can now tell the nodes and connections of `NodeGraph` and `InteractiveGraph` apart. Before, a node had no name and was read only as "node".

- A node is named after its `data.label`, or after the text inside it when the label is not text.
- A connection is named after its label and the nodes it joins, such as "trigger: Start to Process". Before, it used the ids, such as "Edge from 1 to 2".
- The words "node" and "connection" follow the current language.
- A name that you set yourself with `ariaLabel` is kept.
