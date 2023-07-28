---
created: 2022.08.22_02:46:37
updated: 2023.07.14_02:47:28
---
#note #CS #system-design-task 

# Design youtube

#### Server:
- Video could be split into chunks to encode them separately. 
- Audio, Thumbnails could also be processed separately.

##### Cost optimisation:
- Only the most popular videos are served from the CDN
- Some videos could be only popular in certain regions

#### Client:
Video could be split and sent in chunks by a client. To fast re-upload in case of network failure


> [!INFO] See
> [[System Design]]