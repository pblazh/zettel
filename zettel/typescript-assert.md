---
created: 2024.07.27 10:48
updated: 2024.07.27 11:15
aliases:
  - TypeScript assert
tags:
  - note
  - typescript
  - snippet
  - programming
---

# TypeScript assert is

Asserts type

> [!IMPORTANT] It could not be an array function

```typeScript

declare const __brand: unique symbol;
export type Branded<T, B extends string> = T & { [__brand]: B }

type Email = Branded<string, "Email">;

function assertEmail(input: string): asserts input is Email {
  if (isEmail(input)) return;
  throw new Error("Not an email");
}

// @ts-expect-error
sendEmail(email, "Hello");

assertEmail(email);
sendEmail(email, "Hello");
```


> [!INFO] See
> [Programming](programming.md)
> [TypeScript](typescript.md)
> [Type guard](type-guard.md)
