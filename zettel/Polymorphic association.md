---
aliases: 
created: 2023.10.19 06:08
updated: 2024.07.17 07:37
tags: [note, database, programming]
---

# Polymorphic association

The situation when you'd like to have a foreign key to different tables.

```mermaid
classDiagram

class Posts {
    id: PK
}
class Comments{
    id: PK
}

class Likes {
    ref_id: int not null
    kind: enum('Posts' | 'Comments')
}

Posts <.. Likes
Comments <.. Likes

```

Downside is that you can not apply foreign ref constraints as DB can not what table it is references

## Non polymorphic

```mermaid
classDiagram

class Posts {
    id: PK
}
class Comments{
    id: PK
}

class Likes {
    post_id: foreign key
    comment_id: foreign key
}

Posts <.. Likes
Comments <.. Likes

```

```SQL
CHECK (
    COALESCE(post_id::BOOLEAN::INTEGER) +
    COALESCE(comment_id::BOOLEAN::INTEGER)
) = 1 
```

## Multiple tables

```mermaid
classDiagram

class Posts {
    id: PK
}
class Comments{
    id: PK
}

class Posts_likes {
    post_id: foreign key
}

class Comments_likes {
    comment_id: foreign key
}

Posts <.. Posts_likes
Comments <.. Comments_likes

```

> [!INFO] See
> [Programming](Programming.md)
> [Database](Database.md)
