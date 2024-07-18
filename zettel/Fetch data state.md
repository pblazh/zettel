---
aliases: 
created: 2024.02.01 02:06
updated: 2024.07.17 07:37
tags: [note, programming, javascript, hint]
---

# Fetch data state

```typescript
export type Future<T> = Readonly<
  | { state: "IDLE" }
  | { state: "PENDING" }
  | { state: "FULLFILLED"; data: T }
  | { state: "REJECTED"; error: string }
>;

export const useData = <T extends {}, Q extends unknown[]>(
  fetchData: (...args: Q) => { value: Promise<T>; abort: VoidFunction }
): [Future<T>, (...args: Q) => void] => {
  const [future, setFuture] = useState<Future<T>>({ state: "IDLE" });

  const refetch = useCallback((...args: Q) => {
    setFuture({ state: "PENDING" });
    const { value, abort } = fetchData(...args);
    value
      .then((data) => setFuture({ state: "FULLFILLED", data }))
      .catch((error) => setFuture({ state: "REJECTED", error: String(error) }));

    return abort;
  }, []);

  return [future, refetch];
};
```

> [!INFO] See
> [Hints](Hints.md)
