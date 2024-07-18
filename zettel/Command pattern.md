---
aliases: 
created: 2024.07.13 08:59
updated: 2024.07.17 07:37
tags: [note, CS, pattern]
---

# Command pattern

The Command pattern is a behavioural design pattern that turns a request into a stand-alone object, allowing **parameterisation** of clients with different requests, **queuing**, [throttling](throttling-vs-debouncing.md) and **logging** of requests, and supporting **undoable** operations.

```TypeScript
type Command = {
    do: VoidFunction
    undo: VoidFunction
}

const upper: Command = {
    do: () => {
        editor.text = editor.text.toUpperCase()
    },
    undo: () => {
        editor.text = editor.text.toLowerCase()
    }
}

buttonPanel.uppeButton.command = upper
```


> [!INFO] See
> [software-patterns](software-patterns.md)
