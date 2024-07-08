---
created: 2024.07.03 09:59
updated: 2024.07.08 05:04
review: 1 week
---

#note #job-interview #nodejs

# How to copy a folder with attached files and folders using `node:fs`?

By utilising `cp` function:

```javaScript
import { cp } from 'node:fs'

cp(source_folder, destination_folder, { recursive: true }, (err) => {
  if (err) throw err;
  console.log('Folder copied successfully!');
});
```

You can also use the `fs-extra` library in Node.js, which provides additional file system methods including `copy` and`copySync` for recursively copying folders with files and subfolders.

Another option is by utilising `child_process` `exec`. Here is an example

```javaScript
import {exec} from 'node:child_process'

exec('cp -r source_folder destination_folder')
```

Yet another option is to manually by [[recursively walk through directory]]

> [!INFO] See
