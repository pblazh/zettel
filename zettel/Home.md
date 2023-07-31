---
created: 2023.07.14_12:22:05
updated: 2023.07.31_07:06:16
---

# Home

```todoist
name: Tasks 
filter: "today | overdue" 
```

```todoist
name: Inbox 
filter: "#Inbox" 
```

## Inbox

```tasks
(path regex matches /Input.todo/) AND (is not recurring)
limit 5
```

## Pages to see

```tasks
(path regex matches /Pages to see.todo/) AND (is not recurring)
limit 5
```

## Watching list

```tasks
(path regex matches /Watching list.todo/)
limit 5
```

## Recent notes

```dataview
TABLE FROM "zettel" 
SORT updated DESC, file.mtime DESC 
LIMIT 10
```

## [[Reading list#Articles]]

```dataview
list FROM #article and "zettel" WHERE read = false SORT updated desc, file.mtime DESC LIMIT 3
```

## [[Reading list]]

```dataview
LIST FROM #book 
      AND "zettel" 
WHERE current = true 
SORT page / pages
```

## [[Coding tasks]]

```dataview
LIST FROM #coding-task 
WHERE progress = "PENDING" 
   OR progress = "FOLLOW" 
SORT progress DESC, updated DESC, file.mtime DESC 
```