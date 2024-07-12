---
created: 2024.07.12 03:56
updated: 2024.07.12 04:01
---

#note #programming #javascript

# Generator function

Generator function returns a Generator object which conforms to both the [[Iterable protocol]] and the [[Iterator protocol]].

```javaScript
const foo = function* () {
  yield 'a';
  yield 'b';
  yield 'c';
};

let str = '';
for (const val of foo()) {
  str = str + val;
}

console.log(str);
// Expected output: "abc"
```
