---
aliases: 
created: 2023.07.28 08:32
progress: PENDING
updated: 2024.07.17 07:37
tags: [coding-task, tree]
---

# Prefix tree

Implement a [Trie data structure](Trie%20data%20structure.md)

## Solution

```python

class Leaf:
    def __init__(self, value):
        self.value = value
        self._leaf = True

class Node:
    def __init__(self, value):
        self.value = value
        self._leaf = False
        self.leaf = None
        self._children = {}

    def get_child(self, ch):
        return self._children.get(ch, None)

    def add_child(self, ch, node):
        self._children[ch] = node

    def is_leaf(self):
        return self.leaf

    def collect(self):
        out = []
        q = [self]
        while len(q) > 0:
            current = q.pop()
            if current.is_leaf():
                out.append(current.value)
                continue

            q.extend(current._children.values())
        return out

class Trie:
    @staticmethod
    def parent(n):
        return n // 2

    @staticmethod
    def collect(node):
        out = []
        q = [node]
        while len(q) > 0:
            current = q.pop()
            if current.is_leaf():
                out.append(current.value)
                continue

            q.extend(current._children.values())
        return out

    def __init__(self):
        self._root = Node('')
        pass


    def push(self, word):
        node = self._root
        for i, k in enumerate(word):
            next = node.get_child(k)
            if next is None:
                if i == len(word) - 1:
                    next = Leaf(word)
                    node.leaf = next
                    break

                next = Node(k)
                node.add_child(k, next)
            node = next
          
        node.leaf = Leaf(word)

    def find(self, prefix):
        node = self._root
        for i, k in enumerate(prefix):
            if node.is_leaf() and node.value.starts_with(prefix):
                return Trie.collect(node)

            next = node.get_child(k)
            if next is None:
                return []
            else:
                n = next
        return Trie.collect(node)
    def debug (self):
        print(Trie.collect(self._root))


trie = Trie()
trie.push('tree')
trie.push('try')
trie.push('true')
trie.push('win')
trie.push('wish')
trie.debug()

print(trie.find('tr'))

assert True
print('\n')
```

> [!INFO] See
> [Coding tasks](Coding%20tasks.md)
