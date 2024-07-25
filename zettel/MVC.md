---
aliases: 
created: 2023.07.28 08:32
updated: 2024.07.25 08:13
tags: [note, system-design, pattern]
---

# MVC

A family of software design approaches

## Original

> [Original MVC paper](../files/1979-12-MVC.pdf)

View acts as a filter for the model and very similar to ViewModel

```mermaid
flowchart LR

View_1 <---> Model_1
View_2 <---> Model_1
View_3 <---> Model_2

Controller --update--> View_1
Controller --update--> View_2
Controller --update--> View_3
Model
```

## [Martin Fowler](fowler-martin.md) MVC

> Model, View, Controller

```mermaid
flowchart LR

View --notify--> Controller

Controller --update--> Model_1
Model_1 --notify--> View

Controller --update--> Model_2
Model_2 --notify--> View
```

## MVP

> Model, View, Presenter

Like a **MVC** but controller is called **presenter** and **view** get data from it instead of a **model**

```mermaid
flowchart LR

View --notify--> Presenter
Presenter --update--> Model
Model --get data--> Presenter
Presenter --update--> View
```

## MVVM

> Model, View, View-Model

Like a **MVP** but presenter is called **View Model** and **view** is subscribed on changes in a **View Model**

```mermaid
flowchart LR

View --bind--> ViewModel
ViewModel --update--> Model
Model -.notify.-> ViewModel
ViewModel -.notify.-> View
```

## MVVM-C

> Model, View, View-Model, Coordinator

Modification of a **MVVM**

```mermaid
flowchart LR

View --bind--> ViewModel
ViewModel --update--> Model
Model -.notify.-> ViewModel
ViewModel -.notify.-> View
Coordinator --control--> ViewModel
```

## VIPER

> View, Interactor, Presenter, [entity](entity.md), Router

```mermaid
flowchart LR

View --bind--> Presenter
Presenter --update--> Interactor
Interactor -.notify.-> Presenter
Presenter -.notify.-> View
Interactor --manage--> Entity
Entity --notify--> Interactor
Router --manage--> Presenter
```

> [!INFO] See
> [System design](system-design.md)
> [Software patterns](software-patterns.md)
