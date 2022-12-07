---
created: 2022.12.07
---
#note #system-design

# Rendezvous hashing

Rendezvous hashing is an algorithm consistently assign servers to clients.

## Main idea
is to calculate weight of each entry and pick a top one

## Example
For `Client #1` ordered list of weights is  `Server #2`, `Server #1`, `Server #3`
For `Client #2` ordered list of weights is  `Server #3`, `Server #1`, `Server #2`

If `Server #2` is down then for the  `Client #2`  the top is still `Server #3` and for the `Client #1` the choice is `Server #1`

>[!INFO] See also [[Consistent hashing]]
