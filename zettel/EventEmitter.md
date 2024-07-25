---
aliases: 
created: 2024.07.09 04:24
updated: 2024.07.22 12:29
tags: [note, javascript, nodejs]
---

# EventEmitter is

a class in Node.js that allows to listen for events and trigger actions based on those events.

Could be used for the [pub-sub](pub-sub.md), or [observer-pattern](observer-pattern.md) or [Mediator pattern](Mediator%20pattern)

```javascript
const EventEmitter = require('events');

const myEmitter = new EventEmitter();

myEmitter.once('event', (a, b) => {
  console.log('First event occurred', a, b);
});

myEmitter.on('event', () => {
  console.log('Event occurred');
});

myEmitter.emit('event', 'first', 'second');
```

## Error handling

If an event emitter cannot perform its action, it should emit an event to signal that the action failed. In Node.js, the standard way for an event emitter to signal failure is by emitting an error event.

An error event must have its name set to error. It must also be accompanied by an Error object. Let’s see a practical example of emitting an error event.

```javascript
const EventEmitter = require('events');

const myEmitter = new EventEmitter();

myEmitter.on('error', (error) => {
  console.log('Error occurred', error);
});

myEmitter.emit('error', new Error('Some evil));
```

If error event was not captured the runtime capture it and display an error message

# Managing listeners

```javascript
const EventEmitter = require('events');

const myEmitter = new EventEmitter();

const listener =  () => {
  console.log('Event occurred');
};

myEmitter.on('event', listener);
console.log(myEmitter.listenerCount('event'))
myEmitter.off('event', listener);
```

> [!INFO] See
> [programming](programming.md)
