---
aliases: 
created: 2024.07.12 03:02
updated: 2024.07.17 07:37
tags: [note, programming, javascript]
---

# What is ArrayBuffer?

The **`ArrayBuffer`** object is used to represent a generic raw binary data buffer. You can not manipulate ArrayBuffer directly only by using typed arrays or DataView objects

Array buffer could be made resizable by providing a `maxByteLength` to a constructor.

```JavaScript
const ab = new ArrayBuffer( 8, { maxByteLength: 16 })
ab.resize(12);
```



> [!INFO] See
