---
kindle-sync:
  bookId: '47912'
  title: System Design Interview – An insider's guide
  author: Alex Xu
  asin: B08B3FWYBX
  lastAnnotatedDate: '2022-08-10'
  bookImageUrl: 'https://m.media-amazon.com/images/I/615KGTRs1OL._SY160.jpg'
  highlightsCount: 2
---
# System Design Interview – An insiders guide
## Metadata
* Author: [Alex Xu](https://www.amazon.com/Alex-Xu/e/B08BNMFT7P/ref=dp_byline_cont_ebooks_1)
* ASIN: B08B3FWYBX
* Reference: https://www.amazon.com/dp/B08B3FWYBX
* [Kindle link](kindle://book?action=open&asin=B08B3FWYBX)

## Highlights
Join and de-normalization: Once a database has been sharded across multiple servers, it is hard to perform join operations across database shards. A common workaround is to de-normalize the database so that queries can be performed in a single table. — location: [397](kindle://book?action=open&asin=B08B3FWYBX&location=397) ^ref-37115

Join and de-normalization

---
Failure detection — location: [1598](kindle://book?action=open&asin=B08B3FWYBX&location=1598) ^ref-32205

---

Handling temporary failures — location: [1624](kindle://book?action=open&asin=B08B3FWYBX&location=1624) ^ref-59085

---
Gossip protocol works as follows: •Each node maintains a node membership list, which contains member IDs and heartbeat counters. •Each node periodically increments its heartbeat counter. •Each node periodically sends heartbeats to a set of random nodes, which in turn propagate to another set of nodes. •Once nodes receive heartbeats, membership list is updated to the latest info. — location: [1604](kindle://book?action=open&asin=B08B3FWYBX&location=1604) ^ref-54513

---
•If the heartbeat has not increased for more than predefined periods, the member is considered as offline. As shown in Figure 6-11: •Node s0 maintains a node membership list shown on the left side. •Node s0 notices that node s2’s (member ID = 2) heartbeat counter has not increased for a long time. •Node s0 sends heartbeats that include s2’s info to a set of random nodes. Once other nodes confirm that s2’s heartbeat counter has not been updated for a long time, node s2 is marked down, and this information — location: [1612](kindle://book?action=open&asin=B08B3FWYBX&location=1612) ^ref-24335

---
“A hash tree or Merkle tree is a tree in which every non-leaf node is labeled with the hash of the labels or values (in case of leaves) of its child nodes. Hash trees allow efficient and secure verification of the contents of large data structures”. — location: [1642](kindle://book?action=open&asin=B08B3FWYBX&location=1642) ^ref-29217

---
System architecture diagram — location: [1667](kindle://book?action=open&asin=B08B3FWYBX&location=1667) ^ref-45255

---
Write path — location: [1684](kindle://book?action=open&asin=B08B3FWYBX&location=1684) ^ref-25595

---

CHAPTER 7: DESIGN A UNIQUE ID GENERATOR IN DISTRIBUTED SYSTEMS — location: [1734](kindle://book?action=open&asin=B08B3FWYBX&location=1734) ^ref-33575

---

CHAPTER 11: DESIGN A NEWS FEED SYSTEM — location: [2653](kindle://book?action=open&asin=B08B3FWYBX&location=2653) ^ref-21537

---
