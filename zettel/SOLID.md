---
aliases: 
created: 2023.08.25 08:54
updated: 2024.07.17 07:37
tags: [note, CS, programming]
---

# SOLID

## Single Responsibility Principle

The better option would **one reason to change**.

For example here *Urls* has one responsibility, but in case of one service url changed, you have to recompile all the classes:

```mermaid
classDiagram

class Urls
Urls : + string url_1
Urls : + string url_2

class Service_1
Service_1 : + call(Urls.url_1)
Urls <|-- Service_1

class UI_1
UI_1 : - Service_1.call()
Service_1 <|-- UI_1

class Service_2
Service_2 : + call(Urls.url_2)
Urls <|-- Service_2

class UI_2
UI_2 : - Service_2.call()
Service_2 <|-- UI_2

```

## Open / Close Principle

## Liskov Substitution Principle

You have to be able to use sub-type whenever a super-type is used. But actually it is much complicated. See method parameters and return types in [Covariance and contravariance](Covariance%20and%20contravariance.md)

## Interface Segregation Principle

Interface has to be concise and follow a [Single Responsibility Principle](#Single%20Responsibility%20Principle)

Another thing that [Structural typing](Structural%20typing) give a better results here then a nominative typing.

## Dependency Inversion

Classical advice is to use *interfaces* instead of *Classes*. Think about [Structural typing](Structural%20typing)!

> [!INFO] See
> [Programming](Programming.md)
