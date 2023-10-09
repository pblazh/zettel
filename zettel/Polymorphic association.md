---
created: 2023.10.09_11:05:28
updated: 2023.10.09_11:17:19
---

#note #database #programming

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

> [!INFO] See
> [[Programming]]
> [[Database]]