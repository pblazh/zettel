---
created: 2023.11.11_10:32:04
updated: 2023.11.11_10:32:04
---
#note #programming #python

# Python Slots

Python stores __dict__ in for each instance the in heap and wastes a lot of memory.
With store a static amount of memory could be alocated

```python
class MyClass(object):
    __slots__ = ['name', 'identifier']
    def __init__(self, name, identifier):
        self.name = name
        self.identifier = identifier
        self.set_up()
    # ...
```


> [!INFO] See
> [[Programming]]
