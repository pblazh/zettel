---
aliases: 
created: 2023.11.11 11:01
updated: 2024.07.24 10:18
tags: [note]
---

# RabbitMQ

## Exchange

Receives messages from a producer. Set rules how to route message to queues.

## Queue

Buffer messages

## Bind

Connect a specific exchange to a specific queues

![](../excalidraw/rabbitmq.excalidraw.md)

- **Direct** exchange send all messages to an exact queue
- **Topic** exchange send to queues based on topic, where `a.*.c` means `a.ANYTHING.c` and `a.#.c` means `a.anything.something.another.c`
- **Fanout** sends every messages to every bound queue
- **Header** analyse the header of a message to route

## Direct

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
channel.consume(queue, (msg) => console.log(msg.content.toString()))
```

## Workers

One common queue and multiple workers consuming tasks. If prefetched is not set, by default RabbitMQ uses [round-robin](round-robin-scheduling.md) which only works if all the tasks processed by the same time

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

# Routing

Subscribe only on some messages

![](../excalidraw/filtered-direct-exchange-rabbitmq.excalidraw.md)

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
        console.log(msg.content.toString())
        // do work
        channel.ack(msg)
    }, 
    {noAck: false}
)
```

If used with `topic` instead of `direct` the more sophisticated comparison of routes is applied. A route is a string which contains words separated by a dot. `*` substitute any word, `#` substitutes zero or more words

- `a.*.c` - matches `a.b.c` and `a.z.c` , but not `a.b.z.c` etc
- `a.#.c` matches `a.b.c` and `a.b.z.c` etc

# Fanout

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

# Request-Replay

A way to handle [rpc](rpc.md) flow. The idea is to have two queues send a request to one and get a response from another.

![](../excalidraw/rabbitmq_rpc.excalidraw.md)

```JavaScript
import amqplib from 'amqplib'

// both
const connection = await amqp.connect('amqp://localhost')
const channel = await connection.createChannel()
channel.assertQueue('rpc_queue')

// server
channel.prefetch(1);
channel.consume(queue, (msg) => {
    const result = doJob(msg)
    channel.sendToQueue(
        msg.properties.replayTo, 
        result, 
        { correlationId: msg.properties.correlationId}
    )
    channel.ack(msg);
})

// client
// create a temporal own queue to receive results
const { queue } = await channel.assertQueue('', {exclusive: true})
const correlationId = uuid()
const arg = 666

// listen for it (detect if it is our own message)
channel.consume(queue, (msg) => {
        if (msg.properties.correlationId == correlationId){
            console.log(msg)
        }    
    }, 
    { noAck: true }
)

// request a server queuee
channel.sendToQueue(
    'rpc_queue', 
    arg,
    { correlationId, replyTo: queue }
);

```

> [!INFO] See
