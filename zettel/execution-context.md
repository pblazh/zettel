---
aliases: 
created: 2024.07.19 08:41
updated: 2024.07.30 08:08
tags:
  - note
  - job-interview
  - javascript
review: 3 weeks
---

# What is an execution context in JavaScript?

An execution context in JavaScript is the environment in which code is executed, including variables, scope, and this keyword.

> [!INFO]
> It would be nice if instead of `this` they named it `context`

## Practical question

```javaScript
function foo() {
  const x = 10;

  return {
    x: 20,
    bar: () => {
      console.log(this.x); // <-- undefined
    },
    baz: function () {
      console.log(this.x);
    },
  };
}

const y = foo();
// y is an object reuturned by `foo`
y.bar(); // <-- undefined 
// as it's an arrow funciton and it's lookig to globalThis.x
y.baz(); // <-- 20 
// as it is y.x

const obj2 = foo.call({ x: 30 });

obj2.bar(); // <-- 30 
// as it has now own context and looking into bound context instead
obj2.baz(); // <-- 20 
// looking to own context, nothing changed

const bar = obj2.bar;
const baz = obj2.baz;

bar(); // <-- 30 
// as it has no kontext and looking to bound context
baz(); // <-- undefined
// as it has own context and bind didn't affect it
// but later when it was detached from the object it lost context
// and now is looking to globalThis.x
```

> [!INFO] See
> [Technical Interview questions](./technical-interview-questions.md)
