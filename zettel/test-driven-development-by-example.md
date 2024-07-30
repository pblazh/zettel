---
aliases: 
created: 2023.10.09 11:50
updated: 2024.07.24 09:27
read: true
current: false
page: 240
pages: 240
rate: +
authors:   
    - Kent Beck
published: 2002.11.08
ISBN:     9780321146533
tags: [book]
---

# Test Driven Development. By Example

> Author: Kent Beck

Extremely wordy book with not that match of a real content

TDD example is good with a lot of details, but the code quality is awful. A bad example of a Java brain desiase.

## Делаем реализацию реальной

Bank

```java
Money reduce(Expression source, String to) {
    if (source instanceof Money)
        return (Money) source.reduce(to);
    Sum sum = (Sum) source;
    return sum.reduce(to);
}

Money public Money reduce(String to) {
    return this
}
```

*Page No.: 105*

> [!Note]
> Class detection, casting, fake reduce method

-------------------

```java
Money reduce(Expression source, String to) {
    return source.reduce(to);
}
```

*Page No.: 106*

> [!Note]
> Money, Sum, Expression, Bank -- too many abstractions

-------------------

## Обмен валюты

```java
public void testReduceMoneyDifferentCurrency() {
    Bank bank = new Bank();
    bank.addRate("CHF", "USD", 2);
    Money result = bank.reduce(Money.franc(2), "USD");
    assertEquals(Money.dollar(1), result);
}
```

*Page No.: 108*

> [!Note]
> "USD" and .dollar the same abstract expressed differently

-------------------

## Шаблоны тестирования

Как следует завершить сеанс программирования, если вы программируете в одиночку? Оставьте последний тест неработающим

*Page No.: 221*

> [!Note]
> so you don't need to remember where you left yesterday

-------------------
> [!INFO] See
> [Reading list](reading-list.md)
