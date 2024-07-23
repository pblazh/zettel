---
aliases: 
created: 2023.08.25 08:54
updated: 2024.07.18 06:35
tags: [note, CS, programming, pattern]
---

# Decorator pattern

The idea of the pattern is how to implement **O** from **[solid](solid.md)**. It is a wrapper class which implement the same interface as a wrapped object. This way you can combine any number of wrappers in any order.

```TypeScript
interface Doable {
    public void do(){}
}

class Original implements Doable {
    public void do(){ /* do */ }
}

class Logger implements Doable {
    private wrapped: Doable
    constructor(wrapped: Doable){
        this.wrapped = wrapped
    }
    public void do(){ 
        console.log('do')
        this.wrapped.do()
     }
}
class Dumper implements Doable {
    /* ... */
}


const obj = new Dumper(new Logger(new Original()))
obj.do()

```

Another application of the pattern is to decorate functions, so decorator is just a higher order function which accepts a function and return a function of the same signature.

> [!INFO] See
> [Software Patterns](software-patterns.md)
