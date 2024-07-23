---
aliases: 
created: 2023.12.25 01:09
updated: 2024.07.23 11:31
tags: [note, hint, shell]
---

# Shell

- ***prog* 2>&1 | *another*** - redirect stderr into stdout and then pipe it into *another*
- ***prog* |& *another*** - redirect stdout and stderr from *prog* into *another*
- **type *prog*** - gives an information if prog is an alias or a function or ELF
- **join *a* *b* *c*** - join file using one of a columns
- **hexdump** - convert string to hex, binary or decimal
- **od** - --//--
- **xxd** - --//--
- **wait** - wait for background processes to complete
```sh
# run three sub shells and wait for completion
(cd ./first ; ./one) &
two  &
three &
wait
```
- **<<EOF** - here document
```sh
cat > output.txt <<END
one
two
three
END
```

## Signals

Clear on exit

```sh
exit_handler(){
      trap - EXIT # unregister EXIT to not have an infinite loop
      echo "Exit"
      test -r "$TMP_FILE" && rm -f "$TMP_FILE"
}

trap exit_handler EXIT HUP INT TERM QUIT PIPE

TMP_FILE=$(tmpfile)
echo date >> $TMP_FILE
cat $TMP_FILE
```

Another way is to tell shell to exit immediately when child processes exited with

```sh
set -e
```

> [!INFO] See
> [hints](hints.md)
