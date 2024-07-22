---
aliases: 
created: 2024.07.12 03:56
updated: 2024.07.22 12:31
tags: [note, programming, javascript]
---

# Generator function

Generator function returns a Generator object which conforms to both the [Iterable protocol](Iterable%20protocol.md) and the [Iterator protocol](Iterator%20protocol.md).

```javaScript
function* letters() {
  yield "a";
  yield "b";
  yield "c";
}

function* numbers() {
  let resp = yield 1; // <- waits after first call and stores the second
  yield resp * 2;     //    and stores the second call parameter
  yield* letters();   // <- when yield* unrolls the generator
  yield 3
}

// for (n of numbers()) {
//   console.log(n);
// }

const gen = numbers();
console.log(gen.next());
console.log(gen.next(6));
console.log(gen.next());
console.log(gen.next());
console.log(gen.next());
console.log(gen.next());
console.log(gen.next());

/*
Expected output:
{ value: 1, done: false }
{ value: 12, done: false }
{ value: 'a', done: false }
{ value: 'b', done: false }
{ value: 'c', done: false }
{ value: '3', done: false }
{ value: undefined, done: true }
*/
```
