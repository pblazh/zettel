---
aliases: 
created: 2023.08.25 08:54
updated: 2024.07.17 07:37
tags: [collection]
---

# Coding tasks

```dataviewjs
const tasks = dv.pages('"zettel" and #coding-task')
const done = tasks.where(b => b.progress == "DONE")
const pending = tasks.where(b => b.progress == "PENDING")
const follow = tasks.where(b => b.progress == "FOLLOW")
const todo = tasks.where(b => b.progress == "TODO")

const chartData = {
    type: 'pie',
    data: {
      labels: [
        'Done',
        'Follow',
        'Pending',
        'Todo',
      ],
      datasets: [{
        label: 'Coding tasks',
        data: [
            done.length,
            follow.length, 
            pending.length, 
            todo.length, 
        ],
        borderWidth:0,
        backgroundColor: [
          '#aaaaaa',
          '#bbbbbb',
          '#555555',
          '#ffffff',
        ],
      }]
    }
}

window.renderChart(chartData, this.container);
```

## Current

```dataview
TABLE FROM #coding-task WHERE progress = "PENDING" 
```

## Follow-up

```dataview
TABLE FROM #coding-task  WHERE progress = "FOLLOW" SORT created DESC
```

## Todo

```dataview
TABLE FROM #coding-task and "zettel" WHERE progress = "TODO" SORT created DESC
```

- [FAANG-Coding-Interview-Questions](https://github.com/ombharatiya/FAANG-Coding-Interview-Questions)

## Done

```dataview
TABLE FROM #coding-task WHERE progress = "DONE" SORT created DESC
```

## Rest

```dataview
TABLE FROM #coding-task WHERE progress != "DONE" and progress != "PENDING" and progress != "TODO" and progress != "FOLLOW" SORT created DESC
```
