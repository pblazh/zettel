---
aliases: 
created: 2024.07.18 08:30
updated: 2024.07.18 08:33
tags:
  - note
---

# CSP directive `strict-dynamic`

 1. Provide a policy `script-src 'nonce-rAnd0m' 'strict-dynamic';default-src 'self';`
 2. add a loader script
 ```html
 <script src="/script-loader.js" nonce="rAnd0m"></script>
```
3. load dynamic scripts
```javaScript
var s = document.createElement('script');
	s.src = "https://cdn.example.com/some-script-you-need.min.js";
	document.body.appendChild(s);
	```

> [!INFO] See
> [Content Security Policy](content-security-policy.md)
><https://content-security-policy.com/strict-dynamic/>
