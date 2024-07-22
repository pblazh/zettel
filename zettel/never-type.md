---
aliases: 
created: 2023.08.25 08:54
updated: 2024.07.22 12:50
tags: [note, programming, typescript]
---

# Never type

Means the execution might be interrupted and an exception thrown.

## With an exception

```typeScript
function divide(a: number, b: number): number | never {
  if(b === 0)  throw new Error('Error')
  return a / b
}
```

## With a promise

```typeScript
const divided = (a: number, b: number) => new Promise<number | never>((resolve, reject) => {
    if(b === 0) {
      reject(new Error('Error'))
    }else{
      resolve(1 + value)
    }
})
```

## With a switch

Guarantee an exhaustive switch

```typeScript
type AB = 'A' | 'B'
const ab: AB = 'A'

switch(ab){
    case 'A':
        // deal with A
        break
    case 'B':
        // deal with B
        break
    default:
        throw new Error('Never type')
}

```

> [!INFO] See
> [programming](programming.md)
