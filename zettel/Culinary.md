---
created: 2023.11.11 11:01
updated: 2024.04.04 08:39
---

#collection #culinary

# Culinary

## Baking

```dataview
list 
    from  #bakery  
    and "zettel" 
where file.name != this.file.name
SORT file.name

```

## Cooking

```dataview
list 
    from  #culinary 
    and !#bakery 
    and "zettel" 
where file.name != this.file.name
SORT file.name

```
