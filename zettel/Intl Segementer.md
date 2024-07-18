---
aliases: 
created: 2024.06.12 05:54
updated: 2024.07.17 07:37
tags: [note, programming, javascript, nodejs]
---

# Intl Segementer

To properly split string according to locale rules

```javaScript
const str = "吾輩は猫である。名前はたぬき。";
const segmenterJa = new Intl.Segmenter("ja-JP", { granularity: "word" });

const segments = segmenterJa.segment(str);
console.table(Array.from(segments));
// [{segment: '吾輩', index: 0, input: '吾輩は猫である。名前はたぬき。', isWordLike: true},
// etc.
// ]
```
> [!INFO] See
> [Programming](Programming.md)
