---
created: 2023.11.01_21:53:12
updated: 2023.11.01_21:53:12
---
#note #pattern #programming 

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
> [[Programming]]
