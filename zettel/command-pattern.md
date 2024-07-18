---
aliases: 
created: 2024.07.13 08:59
updated: 2024.07.18 06:28
tags: [note, CS, pattern]
---

# command pattern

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
> [Software Patterns](software-patterns.md)
