---
created: 2023.07.23_07:59:17
updated: 2023.07.25_06:27:46
---

#note #system-design

# System Design

## Tasks

```dataview
LIST FROM #system-design 
      AND #system-design-task 
      AND "zettel" 
SORT file.name
```

## Bits

```dataview
LIST FROM #system-design-bit
      AND "zettel" SORT file.name
WHERE file.path != this.file.path
```

## DDD

```dataview
LIST FROM #system-design
      AND #DDD
      AND "zettel"
WHERE file.path != this.file.path
SORT file.name
```

## Database
```dataview
LIST FROM #system-design
      AND #database 
      AND "zettel"
WHERE file.path != this.file.path
SORT file.name
```

## Articles

```dataview
LIST FROM #system-design 
      AND !#system-design-task 
      AND !#system-design-bit 
      AND !#DDD
      AND !#database 
      AND "zettel"
WHERE file.path != this.file.path
SORT file.name
```