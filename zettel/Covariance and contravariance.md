---
created: 2023.08.08_08:22:29
updated: 2023.08.08_08:41:20
---

#note #CS

# Covariance and contravariance

**Variance** is how complex types follow the subtypes of their parts.

### For example

If **Cat** is subtype of **Animal**.

Then *lists* are **covariant** if List of Cats is subtype of List of Animals.

Then *functions* are **contravariant** if `(a: Animal) -> string` is a  subtype of `(a: Cat) -> string`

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

Covariance in parameters breaks a [[Liskov substitution]] principle as the following is not possible

```Java
AnimalShelter shelter = new CatShalter()
shelter.putAnimal(new Animal()) // <- only cats are allowed
```

But it is possible to overcome that with [[Generics]]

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

> [!INFO] See
> [[Programming]]