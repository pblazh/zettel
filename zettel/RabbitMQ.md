---
created: 2023.11.05_16:47:35
updated: 2023.11.05_16:47:35
---
#note

# RabbitMQ

## Elements

### Exchange

Receives messages from a producer. Set rules how to route message to queues.

### Queue

Buffer messages

### Bind

Connect a specific exchange to a specific queues

![[Excalidraw/RabbitMQ.excalidraw]]

- **Direct** exchange send all messages to an exact queue
- **Topic** exchange send to queues based on topic, where `a.*.c` means `a.ANYTHING.c` and `a.#.c` means `a.anything.something.another.c`
- **Fanout** fanouts every messages to every bound queue
- **Header** analyse the header of a message to route

### Direct

```JavaScript
import amqplib from 'amqplib'

// both
const connection = await amqp.connect('amqp://localhost')
const channel = await connection.createChannel()
await channel.assertQueue('something')

// producer
channel.sendToQueue('something', Buffer.from('Hey there'))

// consumer
channel.consume('something', (msg) => console.log(msg.conteng.toString()))
```

## Fanout

```JavaScript
import amqplib from 'amqplib'

// both
const connection = await amqp.connect('amqp://localhost')
const channel = await connection.createChannel()

// producer
channel.assertExchnage('something', 'fanout')
channel.sendToQueue('something', Buffer.from('Hey there'))

// consumer
channel.assertExchnage('something', 'fanout')
const { queue } = await channel.assertQueue('', {exclusive: true})
channel.consume(queue, (msg) => console.log(msg.conteng.toString()))

// producer
channel.sendToQueue('something', Buffer.from('Hey there'))
```

> [!INFO] See
