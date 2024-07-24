---
aliases: 
created: 2024.07.18 08:14
updated: 2024.07.18 08:35
tags:
  - note
---

# Content Security Policy

- `script-src: 'self'` directive allows only load scripts from the same origin as the page itself
 - `script-src: 'unsafe-inline'` directive allows execute inline scripts on the page

> [!ALERT] Important
> [It is only ok to use `unsafe-inline` when it is combined with the strict-dynamic csp directive](../omnivore/unsafe-inline.md)

> [!INFO] See
[ CSP directive `strict-dynamic`](./strict-dynamic-csp-directive.md)
