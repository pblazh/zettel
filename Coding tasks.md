# Coding tasks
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