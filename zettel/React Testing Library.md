---
created: 2023.07.12_09:16:49
updated: 2023.07.29_08:00:31
---

#note #react #programming #javascript

# React Testing Library

|Type of Query|0 Matches|1 Match|>1 Matches|Retry (Async/Await)|
|---|---|---|---|:-:|
|**Single Element**|||||
|`getBy…`|Throw error|Return element|Throw error|No|
|`queryBy…`|Return `null`|Return element|Throw error|No|
|`findBy…`|Throw error|Return element|Throw error|Yes|
|**Multiple Elements**|||||
|`getAllBy…`|Throw error|Return array|Return array|No|
|`queryAllBy…`|Return `[]`|Return array|Return array|No|
|`findAllBy…`|Throw error|Return array|Return array|Yes|

> [!INFO] See
> [[Programming]]