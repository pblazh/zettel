---
aliases: 
created: 2023.08.25 08:54
updated: 2024.07.22 12:24
tags: [note, CS]
---

# Covariance and contravariance

**Variance** is how complex types follow the subtypes of their parts.

## For example

If **Cat** is subtype of **Animal**.

Then *lists* are **covariant** if List of Cats is subtype of List of Animals.

Then *functions* are **contravariant** if `(a: Animal) -> string` is a subtype of `(a: Cat) -> string`

```Java
class Animal {}
class Cat extends Animal {}

class AnimalShelter {
    Animal getAnimalForAdoption() { /* … */ }
    void putAnimal(Animal animal) { /* … */ }
}

class CatShelter extends AnimalShelter {
    Cat getAnimalForAdoption() { /* … */ } // Covariant return type
    void putAnimal(Cat cat) { /* … */ } // Covariant parameter
}
```

Another options are *invariance* when it is a strict type and a *bievariance* when it is an any type

> [!ERROR]
> Covariance in parameters breaks the [Liskov substitution principle](Liskov%20substitution%20principle)
>
> ```Java
> AnimalShelter shelter = new CatShalter()
> shelter.putAnimal(new Animal()) // <- only cats are allowed
> ```

But it is possible to overcome that with [Generics](Generics)

```Java
class Shelter<T extends Animal> {
    T getAnimalForAdoption() { /* … */ }
    void putAnimal(T animal) { /* … */ }
}
    
class CatShelter extends Shelter<Cat> {
    Cat getAnimalForAdoption() { /* … */ }
    void putAnimal(Cat animal) { /* … */ }
}
```

>[!INFO] Rule of thumb
> - If you only read from a parameter you need a covariance
> - If you only write into a parameter you need a contravariance
> - If you do both you need a invariance


>[!INFO]
> [typescript](typescript.md) only allowes covariance of returns in methods, but doesn't care if input parameters are covariant or contravariant


> [!INFO] See
> [programming](programming.md)
