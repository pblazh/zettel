---
aliases: 
created: 2023.11.12 09:13
updated: 2024.07.17 07:37
tags: [note, programming, javascript]
---

# JavaScript Random

There is a dedicated **crypto** module in all the browsers

```javaScript
const array = new Uint32Array(10);
window.crypto.getRandomValues(array);

console.log(`Your lucky numbers are ${ array }`); 
```

> [!INFO] See
> [Programming](Programming.md)
> [JavaScript](JavaScript.md)
