---
created: 2022.08.24
---
#note #CS #system-design 

# Block server
To store big changing files they are split into the separate chunks. Each chunk is processed and stored separately. This way to update a changed file you have only send changed chunks. When file is being downloaded block server collects all the blocks and glue them together

> [!SEE] See the [[Rope data]] structure
