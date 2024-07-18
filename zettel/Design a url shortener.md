---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.17 07:37
tags: [note, CS, system-design, system-design-task]
---

# Design a url shortener

## With counter

Introduce a database table

| id  | long URL   |
| --- | ---------- |
| 1   | google.com |

### When asked to shorten URL

1. Get next id using some kind of increment
2. Write down the id and the long URL
3. Somehow encode id into a string. For example hex
4. Return encoded id

### When asked for a long URL

1. Decode id
2. Look up the database for that id
3. Return a found long URL

### Pros

- Simple
- URLs are ordered

### Cons

- Might to be considered unsecure, as a user could decode an id and ask for a URL for the next one

## With hash

Introduce a database table

| hash    | long URL   |
| ------- | ---------- |
| 2fd4e1c | google.com |

### When asked to shorten URL

1. Calculate a hash for a long URL
2. Shorten the hash i.e. use only the first 7 symbols.
3. Check if that hash exists in the DB
4. If so, add a random string to the URL and go to the step 1.
5. Otherwise write the hash into the database
6. Return hash

### When asked for a long URL

1. Look up the database for that hash. See [Bloom filter](Bloom%20filter.md)
2. Return a found long URL

### Pros

- URLs are secure

### Cons

- Looking up for collision is a resources consuming task

> [!QUESTION] Consider which is better
**301 permanent** or **302 temporal** redirect

> [!INFO] See
> [System Design](System%20Design.md)
