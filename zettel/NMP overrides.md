---
aliases: 
created: 2024.03.22 11:09
updated: 2024.07.17 07:37
tags: [note, hint, javascript]
---

# NMP overrides

The **overrides** key in a package.json let you override dependencies of dependencies

```json
{
    "dependencies":{
        "bar": "2.0.0"
    },
    "overrides": {
        "bar": {
          "foo": "1.0.0"
        }
    }
}
```

PS. In `yarn` its called `resolutions`

> [!INFO] See
> [Hints](Hints.md)
