---
created: 2023.07.14_12:22:05
updated: 2023.08.25_04:55:01
---

# Home

## Today on `= dateformat(date(today), "cccc, dd MMMM yyyy")`

```dataview
TASK
WHERE !completed
AND file.name = dateformat(date(today), "yyyy-MM-dd")
```

## [[Input box]]

```dataview
TASK
WHERE !completed
AND file.name = "Input box"
LIMIT 5
```

## [[Job box]]

```dataview
TASK
WHERE !completed
AND file.name = "Job box"
LIMIT 5
```

## [[Programming box]]

```dataview
TASK
WHERE !completed
AND file.name = "Programming box"
LIMIT 5
```

## Udemy

### [[01 AWS Certified Developer Associate]]

```dataview
TASK
WHERE !completed
AND file.name = "01 AWS Certified Developer Associate"
LIMIT 1
```

### [[02 SQL and PostgreSQL]]

```dataview
TASK
WHERE !completed
AND file.name = "02 SQL and PostgreSQL"
LIMIT 1
```

### [[03 Terraform for the Absolute Beginners]]

```dataview
TASK
WHERE !completed
AND file.name = "03 Terraform for the Absolute Beginners"
LIMIT 1
```

## [[Pages inbox|Pages]]

```dataview
TASK
WHERE !completed
AND file.name = "Pages inbox"
LIMIT 1
```

## [[Articles inbox|Articles]]

```dataview
TASK
WHERE !completed
AND file.name = "Articles inbox"
LIMIT 1
```

## [[Coding tasks]]

```dataview
LIST FROM #coding-task 
WHERE progress = "PENDING" 
   OR progress = "FOLLOW" 
SORT progress DESC, updated DESC, file.mtime DESC 
```

## [[Watching coding interview]]

```dataview
TASK
WHERE !completed
AND file.name = "Watching coding interview"
LIMIT 1
```

## [[Watching lectures]]

```dataview
TASK
WHERE !completed
AND file.name = "Watching lectures"
LIMIT 1
```

## [[Reading list|Books]]

### Now

```dataview
TABLE round(page / pages * 100) + "%"  as "Progress"
FROM #book  AND "zettel" 
WHERE current
```

### Next

```dataview
LIST FROM #book 
      AND "zettel" 
WHERE !current AND !read
SORT rate
LIMIT 3
```

## [[Movies inbox|Watching list]]

```dataview
TASK
WHERE !completed
AND file.name = "Movies inbox"
LIMIT 3
```

## Recent notes

```dataview
TABLE FROM "zettel" 
SORT updated DESC, file.mtime DESC 
LIMIT 10
```

```text
TASK
WHERE !completed
GROUP BY file.link
```