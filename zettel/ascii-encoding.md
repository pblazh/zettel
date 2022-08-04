---
created: 2022.07.31
tags: note CS hack
---

# ascii-encoding
Last four bits of the ASCII number symbols are representing those numbers

```C
0011 0000 -> "0"
0011 0001 -> "1"
0011 0010 -> "2"
0011 0011 -> "3"
0011 0100 -> "4"
...
```

Case sensitivity is the 6th bit

```C
'ABC' = 1000001 1000010 1000011
'abc' = 1100001 1100010 1100011
         ^       ^       ^
```

Delete is punch all holes in a punch curd row
```C
delete = 1111111
```