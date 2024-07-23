---
aliases: 
created: 2024.01.09 08:57
updated: 2024.07.23 01:15
tags: [note, programming, javascript]
---

# Abort controller

**new AbortController();** creates an object with two fields: *signal: [AbortSignal](abort-signal.md)* and *abort*. Signal is passed to fetch options and by calling the *abort* you cant abort the fetch.

>[!WARNING]
>`abort` is a method and has to be bound!

```typeScript

const ensureUser = (data: unknown): User => data as User;

const fetchUser = (): { user: Promise<Unknown>; abort: VoidFunction } => {
  const controller = new AbortController();

  const user = fetch("https://awesome-bank.xyz/api/user", {
    signal: controller.signal,
  }).then((response) => {
      if (!response.ok) throw new Error("Network error");
      return response;
    })
    .then((response) => response.json())
    .then(ensureUser);

  return { user, abort: controller.abort.bind(controller) };
};

export default function App() {
  const [user, setUser] = useState();

  useEffect(() => {
    const { user, abort } = fetchUser();
    user.then(setUser);

    return abort;
  }, []);

  return (
    <div className="App">
      <h1>Awesome Bank</h1>
      <pre>{JSON.stringify(user, null, 2)}</pre>
    </div>
  );
}
```

## Other usages

Signal is an event listener with one event `abort`.

The following example output only once, the rest is skipped.

```javaScript
const one_second = () => new Promise(res => setTimeout(res, 1000))

const thread = async signal => {
  let cancelled = false
  signal.addEventListener('abort', () => {
    cancelled = true
  })

  for (let i = 0; i < 9; i++) {
    await second()
    if (cancelled) return
    console.log(i)
  }
}

async function main() {
  const controller = new AbortController()
  thread(controller.signal)

  await one_second()
  controller.abort()
}

main()
```

> [!INFO] See
> [programming](programming.md)
