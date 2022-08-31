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
        self.children = {}
    def get_child(self, ch):
        return self.get(ch, None)

class Trie:
    @staticmethod
    def parent(n):
        return n // 2

    @staticmethod
    def children(n):
        return n * 2 + 1, n * 2 + 2

    def __init__(self):
        self._root = Node('')
        pass

    def push(self, word):
        pass

    def find(self, prefix):
        n = self._root
        for k in prefix:
           pass 
            
        return []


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
