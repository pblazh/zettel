---
aliases: 
created: 2023.11.12 09:16
updated: 2024.07.17 07:37
tags: [note, javascript, typescript]
---

# [Typescript](Typescript.md) Using

TypeScript introduce a new keyword `using`. It is an analog to `let` and `const`. It is intended to be used to release acquired resources, you have to use it with any object which has a method `[Symbol.dispose]`. This method will be called as soon as the object went out of scope.

```typescript
{
  const getResource = () => {
    return {
      [Symbol.dispose]: () => {
        console.log('Hooray!')
      }
    }
  }
  using resource = getResource();
} 
// 'Hooray!' logged to console
```

There is also an async version of `using` .

Here is an example without `using`.

```typescript
const connection = await getDb();
try {
  // Do stuff with connection
} finally {
  await connection.close();
}
```

And here is with `using`

```typescript
const getConnection = async () => {
  const connection = await getDb();
  return {
    connection,
    [Symbol.asyncDispose]: async () => {
      await connection.close();
    },
  };
};
{
  await using db = getConnection();
  // Do stuff with db.connection
} 
// Automatically closed!
```

> [!INFO] See
> [programming](programming.md)
> [JavaScript](JavaScript.md)
