# Reading list
```dataview
TABLE author as Author, length(rate) as R FROM "zettel" WHERE contains(tags, "book") and read = false SORT rate DESC
```
#  Read Books
```dataview
TABLE author as "Author", length(rate) as "R" FROM "zettel" WHERE contains(tags, "book") and read = true SORT rate DESC
```
# Wathing list
- [Event sourcing -- Udi Dahan](https://www.youtube.com/watch?v=-iuMjjKQnhg)
- [Functional Design Patterns -- Scott Wlaschin](https://www.youtube.com/watch?v=srQt1NAHYC0)
- [ The power of composition -- Scott Wlaschin](https://www.youtube.com/watch?v=oquuPOkz8xo)
- [Codebase deconstruct -- Dan Abramov](https://www.deconstructconf.com/2019/dan-abramov-the-wet-codebase)

# Watching Coding interview
- [Five Module Federation/Micro-Frontend Mistakes](https://www.youtube.com/watch?v=0WIFW3s2fDM)
- [Professional Micro-Frontend Shared State Setup](https://www.youtube.com/watch?v=432thqUKs-Y)
- [Dynamic Programming - Learn to Solve Algorithmic Problems](https://www.youtube.com/watch?v=oBt53YbR9Kk)
- [Greedy Algorithms Tutorial](https://www.youtube.com/watch?v=bC7o8P_Ste4)
- [Graph Algorithms for Technical Interviews](https://www.youtube.com/watch?v=tWVWeAqZ0WU)
- [Google Coding Interview With A Normal Software Engineer](https://www.youtube.com/watch?v=rw4s4M3hFfs)
- [Google Coding Interview With A Facebook Software Engineer](https://www.youtube.com/watch?v=PIeiiceWe_w)
