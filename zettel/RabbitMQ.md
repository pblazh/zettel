---
created: 2023.11.05_16:47:35
updated: 2023.11.05_16:47:35
---
#note

# RabbitMQ

### Exchange

Receives messages from a producer. Set rules how to route message to queues.

### Queue

Buffer messages

### Bind

Connect a specific exchange to a specific queues

![[Excalidraw/RabbitMQ.excalidraw]]

- **Direct** exchange send all messages to an exact queue
- **Topic** exchange send to queues based on topic, where `a.*.c` means `a.ANYTHING.c` and `a.#.c` means `a.anything.something.another.c`
- **Fanout** sends every messages to every bound queue
- **Header** analyse the header of a message to route

### Direct

```JavaScript
import amqplib from 'amqplib'

// both
const queue = 'messaging'
const connection = await amqp.connect('amqp://localhost')
const channel = await connection.createChannel()
await channel.assertQueue(queue)

// producer
channel.sendToQueue(queue, Buffer.from('Hey there'))

// consumer
channel.consume(queue, (msg) => console.log(msg.conteng.toString()))
```

### Workers

One common queue and multiple workers consuming tasks. If prefetched is not set, by default RabbitMQ uses [[Round-robin scheduling|round-robin]] which only works if all the tasks processed by the same time

```JavaScript
import amqplib from 'amqplib'

// both
const queue = 'tasks'
const connection = await amqp.connect('amqp://localhost')
const channel = await connection.createChannel()
await channel.assertQueue(queue)

// producer
setIterval(
    () => channel.sendToQueue(queue, Buffer.from('Hey there')), 
    1000
)

// worker
channel.prefetch(1); // consume only one task at once
channel.consume(
    queue, 
    (msg) => {
        console.log(msg.conteng.toString())
        // do work
        channel.ack(msg)
    }, 
    {noAck: false}
)
```

## Routing

Subscribe only on some messages

![[FilteredDirectExchangeRabbitMQ.excalidraw]]

```JavaScript
import amqplib from 'amqplib'

// both
const exchage = 'logs'
const connection = await amqp.connect('amqp://localhost')
const channel = await connection.createChannel()

await channel.assertExchnage(exchage, 'direct')

// producer
setIterval(
    () => channel.publish(exchage, 'error',  Buffer.from('Hey there')), 
    1000
)

// Errors consumer
const severity = 'error'
const { queue } = await channel.assertQueue('', {exclusive: true})
channel.bindQueue(queue, exchange, severity); // <-- provide route

channel.consume(
    queue, 
    (msg) => {
        console.log(msg.conteng.toString())
        // do work
        channel.ack(msg)
    }, 
    {noAck: false}
)
```

If used with `topic` instead of `direct` the more sophisticated comparison of routes is applied. A route is a string which contains tokens separated by a dot. `*` substitute any token, `#` substitutes any number of tokens

- `a.*.c` - matches `a.b.c` and `a.z.c` , but not `a.b.z.c` etc
- `a.#.c` matches `a.b.c` and `a.b.z.c` etc

## Fanout

Sends every message to every bound queue

```JavaScript
import amqplib from 'amqplib'

// both
const exchage = 'logs'
const connection = await amqp.connect('amqp://localhost')
const channel = await connection.createChannel()

// producer
channel.assertExchnage(exchage, 'fanout')
channel.publish(exchage, '', Buffer.from('Hey there'))

// consumer
channel.assertExchnage(exchage, 'fanout')

// create a temporal own queue and bind it to the exchange
const { queue } = await channel.assertQueue('', {exclusive: true})
channel.bindQueue(queue, exchage, '');

channel.consume(queue, (msg) => console.log(msg.conteng.toString()))

```


> [!INFO] See
