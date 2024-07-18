---
aliases: 
created: 2023.11.12 05:01
updated: 2024.07.17 07:37
tags: [CS, programming, javascript]
---

# Event loop

## Queues

It is implemented using a few queues for **task**s and **micro-task**s:

### Tasks

1. Timer [min-heap](Minimum%20heap%20tree.md) (`setTimeout, setInterval`)
2. I/O queue (`fs, http, etc`)
3. setImmediate
4. close events for async tasks

### Micro-tasks

1. nextTick (`process.nextTick`)
2. [Promise](Promise.md) queue

The timer, I/O, setImmediate, and close queues are all part of **libuv**.

The two micro-task queues, however, are not part of **libuv**.

## Order of execution

First executed a call stack, then if it is empty event queues are executed in order. After each queue [macro-task](macro-task.md) is executed [|micro-tasks](micro-task.md) are executed

1. Any callbacks in the [micro-task](micro-task.md) queue are executed. First, tasks in the [nextTick](process.nextTick) queue and only then tasks in the promise queue.
2. All callbacks within the timer queue are executed.
3. Callbacks in the [micro-task](micro-task.md) queue (if present) are executed after every callback in the timer queue. First, tasks in the nextTick queue, and then tasks in the promise queue.
4. All callbacks within the I/O queue are executed.
5. Callbacks in the [micro-task](micro-task.md) queues (if present) are executed, starting with nextTickQueue and then Promise queue.
6. All callbacks in the setImmediate queue are executed.
7. Callbacks in the [micro-task](micro-task.md) queues (if present) are executed after every callback in the check queue. First, tasks in the nextTick queue, and then tasks in the promise queue.
8. All callbacks in the close queue are executed.
9. For one final time in the same loop, the [micro-task](micro-task.md) queues are executed. First, tasks in the nextTick queue, and then tasks in the promise queue.
10. If events are empty exit the process

> [!INFO] See
> [callback-vs-event-vs-micro-task-vs-task](callback-vs-event-vs-micro-task-vs-task.md)
> [micro-and-macro-tasks-order](micro-and-macro-tasks-order.md)
