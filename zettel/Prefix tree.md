---
created: 2022.08.25
progress: PENDING
---
#coding-task #tree 

# Prefix tree
Implement a [[Trie data structure]]

#### Solution:

```Python

class Node:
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
        return self.children.get(ch, None)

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


trie = Trie()
trie.push('tree')
trie.push('try')
trie.push('true')
trie.push('win')
trie.push('wish')

print(trie.find('tr'))

assert True
print('\n')
```
