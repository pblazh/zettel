---
aliases: 
created: 2023.11.03 06:06
updated: 2024.07.22 10:27
tags: [note, pattern, programming]
---

# Pool vs Push pattern

With push event source call consumers directly whenever new event is available.

```javaScript
source.addEventListenter(callback)
```

With pull consumer ask source about available event when it is ready.

```javaScript
while(true){
    const event = sourse.nextEvent()
    yield
}
```
> [!INFO] See
> [programming](programming.md)
