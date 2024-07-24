---
id: Home
aliases: 
tags: 
created: 2023.10.27 02:01
updated: 2024.07.24 07:56
---

# Home

## Today on `= dateformat(date(today), "cccc, dd MMMM yyyy")`

## [Personal diet](./personal-diet.md)

## [Input Box](./input-box.md)

```dataview
TASK
WHERE !completed
AND file.name = "input-box"
LIMIT 5
```

# Reviews

```dataview
LIST
FROM "zettel" or "01-projects" OR "02-areas"
WHERE (review  AND (date(updated,"yyyy.MM.dd hh:mm") + review <= date(today))
OR (review_at AND date(review_at,"yyyy.MM.dd") <= date(today)))
SORT updated DESC, file.mtime DESC
LIMIT 15
```

## Omnivore

```dataview
LIST
FROM "Omnivore"
WHERE !reviewed
SORT updated DESC, file.mtime DESC
LIMIT 3
```

# [Self review](self-review.md)

# [Brag file](./brag-file.md)

## [Soft skills Job Interview questions](./soft-skills-job-interview-questions.md)

## [Technical Interview questions](./technical-interview-questions.md)

## [Self assignment technical topics](./self-assignment-technical-topics.md)

## [Programming box](./programming-box.md)

```dataview
TASK
WHERE !completed
AND file.name = "programming-box"
LIMIT 5
```

## Udemy

### [04 Microservices with Node JS and React](04%20Microservices%20with%20Node%20JS%20and%20React.md)

```dataview
TASK
WHERE !completed
AND file.name = "04 Microservices with Node JS and React"
LIMIT 3
```

## [Pages Inbox](./pages-inbox.md)

```dataview
TASK
WHERE !completed
AND file.name = "pages-inbox"
LIMIT 1
```

## [Articles](articles-inbox.md)

```dataview
TASK
WHERE !completed
AND file.name = "Articles inbox"
LIMIT 1
```

## [coding-tasks](coding-tasks.md)

```dataview
LIST FROM #coding-task
WHERE progress = "PENDING"
   OR progress = "FOLLOW"
SORT progress DESC, updated DESC, file.mtime DESC
```

## [watching-coding-interview](watching-coding-interview.md)

```dataview
TASK
WHERE !completed
AND file.name = "Watching coding interview"
LIMIT 1
```

## [watching-lectures](watching-lectures.md)

```dataview
TASK
WHERE !completed
AND file.name = "Watching lectures"
LIMIT 1
```

## [Books](reading-list.md)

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

## [Watching list](movies-inbox.md)

```dataview
TASK
WHERE !completed
AND file.name = "Movies inbox"
LIMIT 3
```

## [courses](courses.md)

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
