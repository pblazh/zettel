---
created: 2024.06.12 05:54
updated: 2024.06.12 05:55
created_: 2024-06-12_{{time24}}
updated_: 2024-06-12_{{time24}}
---

#note #programming #javascript #nodejs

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
> [[Programming]]
