---
aliases: 
created: 2024.01.10 07:20
updated: 2024.07.23 10:26
tags: [note, programming, C]
---

# Const values

The following code gives an error as "BAR" is stored in read only memory area.

```C
char *foo = "BAR";
foo[2] = 'Z';
```

The following code, copies value of the string to the stack, and it works

```C
char foo[] = "BAR";
foo[2] = 'Z';
```

Because of that, the first example better to write with const to make this behaviour clear

```C
const char *foo = "BAR";
```

> [!INFO] See
> [programming](programming.md)
