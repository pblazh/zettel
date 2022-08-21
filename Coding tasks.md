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
          '#665c54',
          '#7c6f64',
          '#8ec07c',
          '#689d6a',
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
## Done
```dataview
TABLE FROM #coding-task WHERE progress = "DONE" SORT created DESC
```

## Rest
```dataview
TABLE FROM #coding-task WHERE progress != "DONE" and progress != "PENDING" and progress != "TODO" and progress != "FOLLOW" SORT created DESC
```

