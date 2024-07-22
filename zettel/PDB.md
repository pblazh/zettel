---
aliases: 
created: 2023.11.11 11:01
updated: 2024.07.22 10:25
tags: [note, hint, python]
---

# PDB

```python
import pdb

def make_bread():
    pdb.set_trace()
    return "I don't have time"

print(make_bread())
```

```shell
python -m pdb my_script.py
```

- **c**: continue execution
- **w**: shows the context of the current line it is executing.
- **a**: print the argument list of the current function
- **s**: Execute the current line and stop at the first possible occasion.
- **n**: Continue execution until the next line in the current function is reached or it returns.


> [!INFO] See
> [hints](hints.md)
