---
created: 2024.07.25 11:13
updated: 2024.07.25 11:25
aliases:
  - Observer pattern
  - Observable pattern
tags:
  - note
---

# Observer pattern

The Observer pattern is a behavioural design pattern where an object, known as the subject, maintains a list of dependents, called observers, and notifies them of any state changes.

```typeScript
type Observer = {
    update: VoidFunction
}
type Observervable = {
    addObserver(observer: Observer) => void 
}

// Define the subject
class Subject implements Observable {
  private observers = [];

  addObserver(observer) {
    this.observers.push(observer);
  }

  private notifyObservers() {
    this.observers.forEach(observer => observer.update());
  }

  doStuff() {
    this.notifyObservers()
  }

}

// Define an observer
class MyObserver implements Observer{
  update() {
    console.log('Notified of state change');
  }
}

// Create instances
const subject = new Subject();
const observer1 = new MyObserver();
const observer2 = new MyObserver();

// Add observers to the subject
subject.addObserver(observer1);
subject.addObserver(observer2);

// Notify observers of a state change
subject.notifyObservers();
```

> [!INFO] See
> [Software patterns](software-patterns.md)
