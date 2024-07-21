---
aliases: 
created: 2024.07.01 11:14
updated: 2024.07.18 07:01
tags:
  - note
  - job-interview
  - nodejs
  - javascript
review: 2 months
---

# How can you create [Singleton](./singleton-pattern.md) using a module system in a node?

By storing an instance in a module scope variable and export an accessor function

```typeScript
let instance: Singleont | null = null

export default function getSingleton(){
    return instance ?? (instance = new Singleton());
}
```

Another approach is to use a class with static getter and some kind of a protection from instantiating it manually

```typeScript
const unique:Symbol =  Symbol("unique")

export class Singleton{
    private static instance: Singleton | null = null;
    static getInstance(){
        return Singleton.instance ?? (Singleton.instance = new Singleton(unique));
    }
    constructor(secret: Symbol){
        if(secret !== unique){
            throw new Error('Use Singleton.getInstance instead')
        }
    }
}
     
```


> [!INFO] See
> [Software Patterns](software-patterns.md)
