---
created: 2022.08.01_09:32:54
updated: 2023.07.26_06:08:32
---

# Reading list

##  Current

```dataviewjs
const books = dv.pages('"zettel" and #book')
const current = books
    .where(b => b.current)
    .sort(b => b.page / b.pages, 'desc')
const read = books.where(b => b.read == true)
const toRead = books
    .where(b => !b.read)
    .sort(b => b.rate.length, 'desc')

const chartData = {
    type: 'bar',
    data: {
      labels: [
      ...read.values.map(x => x.file.name),
      ...current.values.map(x => x.file.name),
      ...toRead.values.map(x => x.file.name),
      ],
      datasets: [{
        label: 'Books',
        data: [
            ...read.values.map(() => 100),
            ...current.values.map(x => Math.round(x.page/x.pages*100)),
            ...toRead.values.map(x => 0),
        ],
        borderWidth:0,
        backgroundColor: [
          ...read.values.map(() => '#689d6a'),
          ...current.values.map(() => '#8ec07c'),
          '#665c54',
        ],
      }]
    }
}

window.renderChart(chartData, this.container);
```

```dataview
TABLE author as Author, page, pages 
FROM #book and "zettel" 
WHERE current = true 
SORT rate DESC
```

##  Books to Read

```dataview
TABLE author as Author, rate
FROM #book and "zettel" 
WHERE read = false 
  AND current != true 
SORT rate DESC, name
```

##  Read Books

```dataview
TABLE author as "Author", length(rate) as "R" FROM #book WHERE read = true SORT rate DESC
```

##  Articles

```dataview
TABLE author as "Author" FROM #article and "zettel" WHERE read = false SORT updated DESC
```

## Articles to see

- [React useImperativeHandler](https://reactjs.org/docs/hooks-reference.html#usedeferredvalue)
- [I caught an exception](https://particular.net/blog/but-all-my-errors-are-severe)
- [Architectural principles](https://docs.particular.net/nservicebus/architecture/principles)
- [React. useTransition](https://reactjs.org/docs/hooks-reference.html#usetransition)
- [Messaging](https://docs.particular.net/nservicebus/messaging/)
- [Articles](https://udidahan.com/articles/) by [[Udi Dahan]]
- [Bloom filter](https://en.wikipedia.org/wiki/Bloom_filter)
- [How We Built Prefixy](https://medium.com/@prefixyteam/how-we-built-prefixy-a-scalable-prefix-search-service-for-powering-autocomplete-c20f98e2eff1)
- [Why software is eating the world](https://www.wsj.com/articles/SB10001424053111903480904576512250915629460)

##  Read Articles

```dataview
TABLE author as "Author", length(rate) as "R" FROM #article WHERE read = true SORT rate DESC
```

## Watching list

- [https://neetcode.io/]
- [What is DDD - Eric Evans - DDD Europe 2019](https://www.youtube.com/watch?v=pMuiVlnGqjk)
- [Многоликий DDD](https://www.youtube.com/watch?v=NSN-NXfbEqM)
- [Event Storming на практических кейсах](https://www.youtube.com/watch?v=kJjuTuviZ-E)
- [Event sourcing](https://www.youtube.com/watch?v=-iuMjjKQnhg) by [[Udi Dahan]]
- [Microservices and Rules Engines – a blast from the past](https://www.youtube.com/watch?v=Fuac__g928E)
- [Clean architecture and  Domain-Driven Design](https://www.youtube.com/watch?v=fx6NWIgjH7w)
- [Clean architecture workshop](https://www.youtube.com/watch?v=cZYezl_2mZk)
- [Functional Design Patterns -- Scott Wlaschin](https://www.youtube.com/watch?v=srQt1NAHYC0)
- [The power of composition -- Scott Wlaschin](https://www.youtube.com/watch?v=oquuPOkz8xo)
- [Codebase deconstruct -- Dan Abramov](https://www.deconstructconf.com/2019/dan-abramov-the-wet-codebase)
- [Five Module Federation/Micro-Frontend Mistakes](https://www.youtube.com/watch?v=0WIFW3s2fDM)
- [Professional Micro-Frontend Shared State Setup](https://www.youtube.com/watch?v=432thqUKs-Y)
- [The spelled-out intro to neural networks and backpropagation](https://www.youtube.com/watch?v=VMj-3S1tku0)

## Watching Coding interview

- [How I Failed the Google Coding Interview](https://www.youtube.com/watch?v=4SUJt3dP2Jc)
- [System Design Interview - Distributed Cache](https://www.youtube.com/watch?v=iuqZvajTOyA)
- [Google Systems Design Interview With An Ex-Googler](https://www.youtube.com/watch?v=q0KGYwNbf-0)
- [FAANG System Design Interview](https://www.youtube.com/watch?v=M4lR_Va97cQ)
- [Dynamic Programming - Learn to Solve Algorithmic Problems](https://www.youtube.com/watch?v=oBt53YbR9Kk)
- [Greedy Algorithms Tutorial](https://www.youtube.com/watch?v=bC7o8P_Ste4)
- [Graph Algorithms for Technical Interviews](https://www.youtube.com/watch?v=tWVWeAqZ0WU)
- [Google Coding Interview With A Normal Software Engineer](https://www.youtube.com/watch?v=rw4s4M3hFfs)
- [Google Coding Interview With A Facebook Software Engineer](https://www.youtube.com/watch?v=PIeiiceWe_w)
- [Google Coding Interview With A High School Student](https://www.youtube.com/watch?v=qz9tKlF431k)
- [Speeds Through 3 Coding Interview Problems](https://www.youtube.com/watch?v=dOX0tNIP22U)

## Tutorials

- [A RESTful Tutorial](https://www.restapitutorial.com/index.html)

## Other

[[Tech company blogs]]