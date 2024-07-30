---
created: 2024.07.26 09:40
updated: 2024.07.30 08:04
review: 1 month
aliases:
  - JavaScript error
tags:
  - note
  - job-interview
  - javascript
---

# Why do we need the following fields `Error: error.cause, error.code, error.message, error.stack`?

- **error.message: string** is a human readable description of an error
- **error.code: string** is a machine readable code of an error
- **error.cause: any** is needed when error is rethrown you could provide the original error in that field
- **error.stack: string** is a description of a point in code where the error happened could be obtained via `Error.captureStackTrace(myObject)` or `new Error().stack`

There are subclasses of the **Error**:

- AssertionError
- RangeError
- ReferenceError
- SyntaxError
- TypeError
- SystemError with:
	- address <string> If present, the address to which a network connection failed
	- code <string> The string error code
	- dest <string> If present, the file path destination when reporting a file system error
	- errno <number> The system-provided error number
	- info <Object> If present, extra details about the error condition
	- message <string> A system-provided human-readable description of the error
	- path <string> If present, the file path when reporting a file system error
	- port <number> If present, the network connection port that is not available
	- syscall <string> The name of the system call that triggered the error

> [!INFO] See
> [Technical Interview questions](./technical-interview-questions.md)
