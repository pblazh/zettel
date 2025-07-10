---
aliases:
  - Reading list
created: 2023.08.25 08:54
updated: 2024.07.30 03:51
tags:
  - collection
---

# Reading list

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
            ...current.values.map(x => x.progress? parseInt(x.progress) :  Math.round(x.page/x.pages*100)),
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

## Current books

```dataview
TABLE author as Author, page, pages 
FROM #book and "zettel" 
WHERE current = true 
SORT rate DESC
```

## Top books

```dataview
TABLE author as Author, page, pages 
FROM #book and "zettel" 
WHERE top = true 
SORT rate DESC
```

## Books to Read

```dataview
TABLE authors as Authors, rate
FROM #book and "zettel" 
WHERE read = false 
  AND current != true 
SORT rate DESC, name
```

## Read Books

```dataview
TABLE author as "Author", length(rate) as "R" FROM #book WHERE read = true SORT rate DESC
```

## Articles

```dataview
TABLE author as "Author" FROM #article and "zettel" WHERE read = false SORT updated DESC
```

## Read Articles

```dataview
TABLE author as "Author", length(rate) as "R" FROM #article WHERE read = true SORT rate DESC
```

## Tutorials

- [A RESTful Tutorial](https://www.restapitutorial.com/index.html)

## Fictional authors
- Jarosław Grzędowicz
- Robert Wegner
- Jacek Dukaj
- Jacek Komuda
- Szczepan Twardoch
- Olga Tokarczuk: # Prawiek i inne czasy
- Макс Кідрук
- Valeriy Shevchuk
- Павло Загребельний: # Смерть у Києві
- Юрій Шовкопляс
- Юрій Винничук
- Богдан Коломійчук: Експрес до Ґаліції 


## Other

[tech-company-blogs](tech-company-blogs.md)
