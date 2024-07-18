---
aliases: 
created: 2023.08.25 08:54
updated: 2024.07.17 07:37
tags: [note, programming, javascript]
---

# hasOwnProperty

```javaScript
const x = { y:'value' }; 

console.log(
    '"x" has a property "y"', 
    x.hasOwnProperty('y')
);

console.log(
    '"Object" does not have a property "[object]"', 
    Object.hasOwnProperty(x, 'y')
);

console.log(
    '"x" has a property "y"', 
    Object.hasOwnProperty.call(x, 'y')
);

try{
    const z = Object.create(null);
    z.hasOwnProperty('age'); // throws a TypeError
}catch(err){
    console.log(
        err.message, 
        'because hasOwnProperty is not defined in the "z" prototype'
    )
}
```

> [!INFO] See
> [JavaScript](JavaScript.md)
