# Coding tasks


```dataviewjs
const tasks = dv.pages("#coding-task")
const done = tasks.where(b => b.progress == "DONE")
const pending = tasks.where(b => b.progress == "PENDING")
const todo = tasks.where(b => b.progress == "TODO")

const chartData = {
    type: 'pie',
    data: {
      labels: [
        'Done',
        'Pending',
        'Todo',
      ],
      datasets: [{
        label: 'Coding tasks',
        data: [
            done.length,
            pending.length, 
            todo.length, 
        ],
        borderWidth:0,
        backgroundColor: [
          '#b8bb26',
          '#fabd2f',
          '#928374',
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
## Todo
```dataview
TABLE FROM #coding-task  WHERE progress = "TODO" SORT created DESC
```
## Done
```dataview
TABLE FROM #coding-task WHERE progress = "DONE" SORT created DESC
```

## Rest
```dataview
TABLE FROM #coding-task WHERE progress != "DONE" and progress != "PENDING" and progress != "TODO" SORT created DESC
```

