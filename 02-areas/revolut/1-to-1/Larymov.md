---
aliases: 
tags: 
created: 2025.03.14 09:24
updated: 2025.03.14 10:25
---

# 2025.03.14

- Code review
	- types instead of interfaces
	- Unions instead of enums
		- In mock `as Type` is used
	- Advice data validation in API
		- zod
	- hooks/some.ts instead of hooks.ts
	- use assert or guard functions `const errorMsg = (error as ErrorObject)?.response?.data?.detail
	- type alias instead of `createdAt: string`
