---
kindle-sync:
  bookId: '47912'
  title: System Design Interview – An insider's guide
  author: Alex Xu
  asin: B08B3FWYBX
  lastAnnotatedDate: '2022-08-15'
  bookImageUrl: 'https://m.media-amazon.com/images/I/615KGTRs1OL._SY160.jpg'
  highlightsCount: 22
---
# System Design Interview – An insiders guide
## Metadata
* Author: [Alex Xu](https://www.amazon.com/Alex-Xu/e/B08BNMFT7P/ref=dp_byline_cont_ebooks_1)
* ASIN: B08B3FWYBX
* Reference: https://www.amazon.com/dp/B08B3FWYBX
* [Kindle link](kindle://book?action=open&asin=B08B3FWYBX)

## Highlights
---

CHAPTER 11: DESIGN A NEWS FEED SYSTEM — location: [2653](kindle://book?action=open&asin=B08B3FWYBX&location=2653) ^ref-21537

---

Fanout on write. — location: [2738](kindle://book?action=open&asin=B08B3FWYBX&location=2738) ^ref-54537

---
•Fetching news feed is fast because the news feed is pre-computed during write time. — location: [2743](kindle://book?action=open&asin=B08B3FWYBX&location=2743) ^ref-61075

---
•For inactive users or those rarely log in, pre-computing news feeds waste computing resources. — location: [2748](kindle://book?action=open&asin=B08B3FWYBX&location=2748) ^ref-45694

---
Fanout on read. — location: [2749](kindle://book?action=open&asin=B08B3FWYBX&location=2749) ^ref-4217

---
•Data is not pushed to friends so there is no hotkey problem. — location: [2754](kindle://book?action=open&asin=B08B3FWYBX&location=2754) ^ref-22271

---
•Fetching the news feed is slow as the news feed is not pre-computed. — location: [2756](kindle://book?action=open&asin=B08B3FWYBX&location=2756) ^ref-48303

---
Cache architecture — location: [2793](kindle://book?action=open&asin=B08B3FWYBX&location=2793) ^ref-18206

---
[2] Friend of Friend recommendations Neo4j and SQL Sever: http://geekswithblogs.net/brendonpage/archive/2015/10/26/friend-of-friend-recommendations-with-neo4j.aspx — location: [2831](kindle://book?action=open&asin=B08B3FWYBX&location=2831) ^ref-27721

Tree darabases

---
DESIGN A CHAT SYSTEM — location: [2835](kindle://book?action=open&asin=B08B3FWYBX&location=2835) ^ref-25223

---
daily active users (DAU). — location: [2855](kindle://book?action=open&asin=B08B3FWYBX&location=2855) ^ref-6114

---
Polling As shown in Figure 12-3, polling is a technique that the client periodically asks the server if there are messages available. — location: [2899](kindle://book?action=open&asin=B08B3FWYBX&location=2899) ^ref-46154

---
Long polling Because polling could be inefficient, the next progression is long polling (Figure 12-4). In long polling, a client holds the connection open until there are actually new messages available or a timeout threshold has been reached. Once the client receives new messages, it immediately sends another request to the server, restarting the process. — location: [2904](kindle://book?action=open&asin=B08B3FWYBX&location=2904) ^ref-55222

---
If you use round robin for load balancing, — location: [2910](kindle://book?action=open&asin=B08B3FWYBX&location=2910) ^ref-17500

---
•A server has no good way to tell if a client is disconnected. — location: [2912](kindle://book?action=open&asin=B08B3FWYBX&location=2912) ^ref-17126

---
WebSocket connections generally work even if a firewall is in place. This is because they use port 80 or 443 which are also used by HTTP/HTTPS connections. — location: [2921](kindle://book?action=open&asin=B08B3FWYBX&location=2921) ^ref-6423

---
relational databases or NoSQL databases? To make an informed decision, we will examine the data types and read/write patterns. — location: [2973](kindle://book?action=open&asin=B08B3FWYBX&location=2973) ^ref-47015

---
Selecting the correct storage system that supports all of our use cases is crucial. We recommend key-value stores for the following reasons: •Key-value stores allow easy horizontal scaling. •Key-value stores provide very low latency to access data. •Relational databases do not handle long tail [3] of data well. When the indexes grow large, random access is expensive. — location: [2986](kindle://book?action=open&asin=B08B3FWYBX&location=2986) ^ref-58301

---
heartbeat mechanism — location: [3101](kindle://book?action=open&asin=B08B3FWYBX&location=3101) ^ref-3212

---
Messenger and WhatsApp process 60 billion messages a day: https://www.theverge.com/2016/4/12/11415198/facebook-messenger-whatsapp-number-messages-vs-sms-f8-2016 — location: [3142](kindle://book?action=open&asin=B08B3FWYBX&location=3142) ^ref-39839

---
End-to-end encryption: https://faq.whatsapp.com/en/android/28030015/ — location: [3159](kindle://book?action=open&asin=B08B3FWYBX&location=3159) ^ref-35728

---
CHAPTER 13: DESIGN A SEARCH AUTOCOMPLETE SYSTEM — location: [3165](kindle://book?action=open&asin=B08B3FWYBX&location=3165) ^ref-14942

---
