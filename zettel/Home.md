---
id: Home
aliases: []
tags: []
created: 2023.10.27 02:01
updated: 2024.07.15 02:06
---

# Home

## Today on `= dateformat(date(today), "cccc, dd MMMM yyyy")`

## [[Personal diet]]

## [[Input box]]

```dataview
TASK
WHERE !completed
AND file.name = "Input box"
LIMIT 5
```

# Review

```dataview
LIST
FROM "zettel"
WHERE (review  AND (date(updated,"yyyy.MM.dd hh:mm") + review <= date)
OR (review_at AND date(review_at,"yyyy.MM.dd") <= date))
LIMIT 5
```
```dataview
LIST
FROM "01. Projects"
WHERE (review  AND (date(updated,"yyyy.MM.dd hh:mm") + review <= date)
OR (review_at AND date(review_at,"yyyy.MM.dd") <= date))
LIMIT 5
```
```dataview
LIST
FROM "02. Areas"
WHERE (review  AND (date(updated,"yyyy.MM.dd hh:mm") + review <= date)
OR (review_at AND date(review_at,"yyyy.MM.dd") <= date))
LIMIT 5
```
```dataview
LIST
FROM "02. Areas"
WHERE ((review_at))
LIMIT 5
```

# [[Brag file]]

## [[Soft skills Job Interview questions]]

## [[Technical Interview questions]]

## [[Self assignment technical topics]]

## [[List of questions to an interviewer]]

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

## Projects

```dataview
LIST FROM "Projects" AND #project
SORT updated DESC, file.mtime DESC
GROUP BY file.link
```

## Udemy

### [[04 Microservices with Node JS and React]]

```dataview
TASK
WHERE !completed
AND file.name = "04 Microservices with Node JS and React"
LIMIT 3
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
SORT rate DESC
LIMIT 3
```

## [[Movies inbox|Watching list]]

```dataview
TASK
WHERE !completed
AND file.name = "Movies inbox"
LIMIT 3
```

## [[Courses]]

```dataview
TASK
WHERE !completed
AND file.name = "Courses"
LIMIT 3
```

## Recent notes

```dataview
TABLE FROM "zettel"
SORT updated DESC, file.mtime DESC
LIMIT 10
```
