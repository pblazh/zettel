---
created: 2023.07.29_07:54:31
updated: 2023.07.29_07:58:25
---

#note #programming #javascript

# JavaScript Random

There is a dedicated **crypto** module in all the browsers

```javaScript
const array = new Uint32Array(10);
window.crypto.getRandomValues(array);

console.log(`Your lucky numbers are ${ array }`); 
```

> [!INFO] See
> [[Programming]]
> [[JavaScript]]