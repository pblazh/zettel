---
aliases: 
created: 2024.01.30 06:36
updated: 2024.07.17 07:37
tags: [note, programming, hint, javascript]
---

# RegExp

Find multiple entries. Global flag is required.

```javaScript
const text = 'When the sun is a star or the blob'
const re = (/\W(t(?<letter>h)e|a)\W/gi)
let found
while((found = re.exec(text))){
      console.log(found)
        // found = [matched, capt group 1, capt group 2, etc...]
        // + found.index -- index of a current match
        // + found.input -- full text
        // + found.groups -- present if there are any named capture groups

} 
```

The same with **matchAll**

```javaScript
const text = 'When the sun is a star or the blob'
const re = (/\W(t(?<letter>h)e|a)\W/gi)
const foundAll = text.matchAll(re)
for(let found of foundAll){
      console.log(found)
} 
```


> [!INFO] See
> [hints](hints.md)
