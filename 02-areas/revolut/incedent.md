---
aliases: 
created: 2024.07.09 06:50
updated: 2025.05.29 01:30
tags: [note]
---

# Incedents

## SOT-1316 2025.05.20

### Origins

- API contract is:
	- verification.id
	- verification.token
	- Both of those fields are needed for discoverability
	
- SSO send us challenge.id instead of verification.id
	- We can live with it right now but not in future as SSO not the only client
- SSO changed format of the id without notifying
- Tests did not discovered as they are run agains vision api, not SSO api
- Deployment was slow due to CI load
- Validation was out of sync on back and front

- Solution
	- Quick-fix
		- Stop validating verification.id
		- Sync back and front validation
	- Long-term-fix
		- Store verification.id inside the JWToken
		- Deprecate verification.id in our API

<https://revolut.atlassian.net/wiki/spaces/FC/pages/4592731862/Token+Schema>

> [!INFO] See
