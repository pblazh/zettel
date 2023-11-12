---
created: 2023.06.27_03:28:28
updated: 2023.07.29_08:01:00
---

#note #CS #programming #pattern

# Decorator pattern

The idea of the pattern is how to implement **O** from **[[SOLID]]**.  It is a wrapper class which implement the same interface as a wrapped object. This way you can combine any number of wrappers in any order.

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

> [!INFO] See
> [[Software patterns]]