---
kindle-sync:
  bookId: '21757'
  title: >-
    Designing Data-Intensive Applications: The Big Ideas Behind Reliable,
    Scalable, and Maintainable Systems
  author: Martin Kleppmann
  asin: B06XPJML5D
  lastAnnotatedDate: '2023-06-28'
  bookImageUrl: 'https://m.media-amazon.com/images/I/91YfNb49PLL._SY160.jpg'
  highlightsCount: 92
created: 2023.07.28 08:32
updated: 2024.07.05 09:11
---

# Designing Data-Intensive Applications

## Metadata

- Author: [Martin Kleppmann](https://www.amazon.com/Martin-Kleppmann/e/B00Q43XKD6/ref=dp_byline_cont_ebooks_1)
- ASIN: B06XPJML5D

- Reference: https://www.amazon.com/dp/B06XPJML5D
- [Kindle link](kindle://book?action=open&asin=B06XPJML5D)

## Highlights

data-intensive, as opposed to compute-intensive. Raw CPU power is rarely a limiting factor for these applications—bigger problems are usually the amount of data, the complexity of data, and the speed at which it is changing. — location: [206](kindle://book?action=open&asin=B06XPJML5D&location=206) ^ref-56902

---

A fault is usually defined as one component of the system deviating from its spec, whereas a failure is when the system as a whole stops providing the required service to the user. It is impossible to reduce the probability of a fault to zero; therefore it is usually best to design fault-tolerance mechanisms that prevent faults from causing failures. — location: [294](kindle://book?action=open&asin=B06XPJML5D&location=294) ^ref-28047

---

Latency and response time Latency and response time are often used synonymously, but they are not the same. The response time is what the client sees: besides the actual time to process the request (the service time), it includes network delays and queueing delays. Latency is the duration that a request is waiting to be handled—during which it is latent, awaiting service [17]. — location: [492](kindle://book?action=open&asin=B06XPJML5D&location=492) ^ref-27350

---

If you take your list of response times and sort it from fastest to slowest, then the median is the halfway point: for example, if your median response time is 200 ms, that means half your requests return in less than 200 ms, and half your requests take longer than that. This — location: [522](kindle://book?action=open&asin=B06XPJML5D&location=522) ^ref-35369

---

The median is also known as the 50th percentile, — location: [526](kindle://book?action=open&asin=B06XPJML5D&location=526) ^ref-28965

---

While distributing stateless services across multiple machines is fairly straightforward, taking stateful data systems from a single node to a distributed setup can introduce a lot of additional complexity. For this reason, common wisdom until recently was to keep your database on a single node (scale up) until scaling cost or high-availability requirements forced you to make it distributed. — location: [613](kindle://book?action=open&asin=B06XPJML5D&location=613) ^ref-64733

---

In an early-stage startup or an unproven product it’s usually more important to be able to iterate quickly on product features than it is to scale to some hypothetical future load. — location: [628](kindle://book?action=open&asin=B06XPJML5D&location=628) ^ref-35551

---

Operability Make it easy for operations teams to keep the system running smoothly. Simplicity Make it easy for new engineers to understand the system, by removing as much complexity as possible from the system. (Note this is not the same as simplicity of the user interface.) Evolvability Make it easy for engineers to make changes to the system in the future, adapting it for unanticipated use cases as requirements change. Also known as extensibility, modifiability, or plasticity. — location: [644](kindle://book?action=open&asin=B06XPJML5D&location=644) ^ref-35524

---

complexity as accidental if it is not inherent in the problem that the software solves (as seen by the users) but arises only from the implementation. — location: [697](kindle://book?action=open&asin=B06XPJML5D&location=697) ^ref-25204

---

Laurie Voss: “AWS: The Good, the Bad and the Ugly,” blog.awe.sm, December 18, 2012. — location: [783](kindle://book?action=open&asin=B06XPJML5D&location=783) ^ref-17070

---

Nelson Minar: “Leap Second Crashes Half the Internet,” somebits.com, July 3, 2012. — location: [789](kindle://book?action=open&asin=B06XPJML5D&location=789) ^ref-39913

---

Tyler Treat: “Everything You Know About Latency Is Wrong,” bravenewgeek.com, December 12, 2015. — location: [828](kindle://book?action=open&asin=B06XPJML5D&location=828) ^ref-33816

---

Baron Schwartz: “Why Percentiles Don’t Work the Way You Think,” solarwinds.com, November 18, 2016. — location: [842](kindle://book?action=open&asin=B06XPJML5D&location=842) ^ref-12273

---

Rich Hickey: “Simple Made Easy,” at Strange Loop, September 2011. — location: [856](kindle://book?action=open&asin=B06XPJML5D&location=856) ^ref-31738

---

Unfortunately, normalizing this data requires many-to-one relationships (many people live in one particular region, many people work in one particular industry), which don’t fit nicely into the document model. In relational databases, it’s normal to refer to rows in other tables by ID, because joins are easy. In document databases, joins are not needed for one-to-many tree structures, and support for joins is often weak.iii — location: [1063](kindle://book?action=open&asin=B06XPJML5D&location=1063) ^ref-48942

---

However, if your application does use many-to-many relationships, the document model becomes less appealing. It’s possible to reduce the need for joins by denormalizing, but then the application code needs to do additional work to keep the denormalized data consistent. Joins can be emulated in application code by making multiple requests to the database, but that also moves complexity into the application and is usually slower than a join performed by specialized code inside the database. In such cases, using a document model can lead to significantly more complex application code and worse performance [15]. — location: [1187](kindle://book?action=open&asin=B06XPJML5D&location=1187) ^ref-54619

---

Document databases are sometimes called schemaless, but that’s misleading, as the code that reads the data usually assumes some kind of structure—i.e., there is an implicit schema, but it is not enforced by the database [20]. A more accurate term is schema-on-read (the structure of the data is implicit, and only interpreted when the data is read), in contrast with schema-on-write (the traditional approach of relational databases, where the schema is explicit and the database ensures all written data conforms to it) — location: [1202](kindle://book?action=open&asin=B06XPJML5D&location=1202) ^ref-2960

---

The database typically needs to load the entire document, even if you access only a small portion of it, which can be wasteful on large documents. On updates to a document, the entire document usually needs to be rewritten—only — location: [1270](kindle://book?action=open&asin=B06XPJML5D&location=1270) ^ref-1864

---

PostgreSQL since version 9.3 [8], MySQL since version 5.7, and IBM DB2 since version 10.5 [30] also have a similar level of support for JSON documents. — location: [1303](kindle://book?action=open&asin=B06XPJML5D&location=1303) ^ref-55700

---

The fact that SQL is more limited in functionality gives the database much more room for automatic optimizations. Finally, declarative languages often lend themselves to parallel execution. — location: [1366](kindle://book?action=open&asin=B06XPJML5D&location=1366) ^ref-38988

---

document.evaluate()—which — location: [1462](kindle://book?action=open&asin=B06XPJML5D&location=1462) ^ref-56137

---

The moral of the story is that a NoSQL system may find itself accidentally reinventing SQL, albeit in disguise. — location: [1604](kindle://book?action=open&asin=B06XPJML5D&location=1604) ^ref-58160

---

But what if many-to-many relationships are very common in your data? The relational model can handle simple cases of many-to-many relationships, but as the connections within your data become more complex, it becomes more natural to start modeling your data as a graph. — location: [1616](kindle://book?action=open&asin=B06XPJML5D&location=1616) ^ref-18792

---

property graph model — location: [1648](kindle://book?action=open&asin=B06XPJML5D&location=1648) ^ref-26095

---

triple-store model — location: [1649](kindle://book?action=open&asin=B06XPJML5D&location=1649) ^ref-62754

---

Example 2-2. Representing a property graph using a relational schema CREATE TABLE vertices (     vertex_id   integer PRIMARY KEY,     properties  json ); CREATE TABLE edges (     edge_id     integer PRIMARY KEY,     tail_vertex integer REFERENCES vertices (vertex_id),     head_vertex integer REFERENCES vertices (vertex_id),     label       text,     properties  json ); CREATE INDEX edges_tails ON edges (tail_vertex); CREATE INDEX edges_heads ON edges (head_vertex); — location: [1672](kindle://book?action=open&asin=B06XPJML5D&location=1672) ^ref-53899

---

In a relational database, you usually know in advance which joins you need in your query. In a graph query, you may need to traverse a variable number of edges before you find the vertex you’re looking for—that is, the number of joins is not fixed in advance. — location: [1772](kindle://book?action=open&asin=B06XPJML5D&location=1772) ^ref-26520

---

Since SQL:1999, this idea of variable-length traversal paths in a query can be expressed using something called recursive common table expressions (the WITH RECURSIVE syntax). — location: [1786](kindle://book?action=open&asin=B06XPJML5D&location=1786) ^ref-62887

---

Triple-Stores — location: [1888](kindle://book?action=open&asin=B06XPJML5D&location=1888) ^ref-47202

---

In a triple-store, all information is stored in the form of very simple three-part statements: (subject, predicate, object). For example, in the triple (Jim, likes, bananas), Jim is the subject, likes is the predicate (verb), and bananas is the object. — location: [1894](kindle://book?action=open&asin=B06XPJML5D&location=1894) ^ref-24461

---

The Resource Description Framework (RDF) [41] was intended as a mechanism for different websites to publish data in a consistent format, allowing data from different websites to be automatically combined into a web of data—a kind of internet-wide “database of everything.” — location: [1939](kindle://book?action=open&asin=B06XPJML5D&location=1939) ^ref-33340

---

In practice, Datalog is used in a few data systems: for example, it is the query language of Datomic — location: [2051](kindle://book?action=open&asin=B06XPJML5D&location=2051) ^ref-4106

---

Document databases target use cases where data comes in self-contained documents and relationships between one document and another are rare. Graph databases go in the opposite direction, targeting use cases where anything is potentially related to everything. — location: [2144](kindle://book?action=open&asin=B06XPJML5D&location=2144) ^ref-46001

---

However, your application most likely still assumes that data has a certain structure; it’s just a question of whether the schema is explicit (enforced on write) or implicit (assumed on read). — location: [2151](kindle://book?action=open&asin=B06XPJML5D&location=2151) ^ref-45682

---

Full-text search is arguably a kind of data model that is frequently used alongside databases. — location: [2166](kindle://book?action=open&asin=B06XPJML5D&location=2166) ^ref-24528

---

Pramod J. Sadalage and Martin Fowler: NoSQL Distilled. Addison-Wesley, August 2012. ISBN: 978-0-321-82662-6 — location: [2207](kindle://book?action=open&asin=B06XPJML5D&location=2207) ^ref-10038

---

Martin Fowler: “Schemaless Data Structures,” martinfowler.com, January 7, 2013. — location: [2253](kindle://book?action=open&asin=B06XPJML5D&location=2253) ^ref-44998

---

Martin Odersky: “The Trouble with Types,” at Strange Loop, September 2013. — location: [2258](kindle://book?action=open&asin=B06XPJML5D&location=2258) ^ref-27621

---

many databases internally use a log, which is an append-only data file. — location: [2386](kindle://book?action=open&asin=B06XPJML5D&location=2386) ^ref-24769

---

well-chosen indexes speed up read queries, but every index slows down writes. — location: [2405](kindle://book?action=open&asin=B06XPJML5D&location=2405) ^ref-1747

---

the simplest possible indexing strategy is this: keep an in-memory hash map where every key is mapped to a byte offset in the data file—the — location: [2421](kindle://book?action=open&asin=B06XPJML5D&location=2421) ^ref-43195

---

A good solution is to break the log into segments of a certain size by closing a segment file when it reaches a certain size, and making subsequent writes to a new segment file. We can then perform compaction on these segments, — location: [2440](kindle://book?action=open&asin=B06XPJML5D&location=2440) ^ref-21728

---

If you want to delete a key and its associated value, you have to append a special deletion record to the data file (sometimes called a tombstone). — location: [2461](kindle://book?action=open&asin=B06XPJML5D&location=2461) ^ref-61452

---

Concurrency control As writes are appended to the log in a strictly sequential order, a common implementation choice is to have only one writer thread. Data file segments are append-only and otherwise immutable, so they can be read concurrently by multiple threads. — location: [2470](kindle://book?action=open&asin=B06XPJML5D&location=2470) ^ref-36238

---

The hash table must fit in memory, so if you have a very large number of keys, you’re out of luck. In principle, you could maintain a hash map on disk, but unfortunately it is difficult to make an on-disk hash map perform well. — location: [2486](kindle://book?action=open&asin=B06XPJML5D&location=2486) ^ref-20818

---

Range queries are not efficient. — location: [2490](kindle://book?action=open&asin=B06XPJML5D&location=2490) ^ref-65274

---

Now we can make a simple change to the format of our segment files: we require that the sequence of key-value pairs is sorted by key. We call this format Sorted String Table, or SSTable for short. — location: [2504](kindle://book?action=open&asin=B06XPJML5D&location=2504) ^ref-64547

---

Merging segments is simple and efficient, even if the files are bigger than the available memory. The approach is like the one used in the mergesort — location: [2510](kindle://book?action=open&asin=B06XPJML5D&location=2510) ^ref-20504

---

When a write comes in, add it to an in-memory balanced tree data structure (for example, a red-black tree). This in-memory tree is sometimes called a memtable. When the memtable gets bigger than some threshold—typically a few megabytes—write it out to disk as an SSTable file. — location: [2543](kindle://book?action=open&asin=B06XPJML5D&location=2543) ^ref-41056

---

In order to serve a read request, first try to find the key in the memtable, then in the most recent on-disk segment, then in the next-older segment, etc. — location: [2547](kindle://book?action=open&asin=B06XPJML5D&location=2547) ^ref-21045

---

Originally this indexing structure was described by Patrick O’Neil et al. under the name Log-Structured Merge-Tree (or LSM-Tree) [10], building on earlier work on log-structured filesystems [11]. Storage engines that are based on this principle of merging and compacting sorted files are often called LSM storage engines. — location: [2570](kindle://book?action=open&asin=B06XPJML5D&location=2570) ^ref-20671

---

In size-tiered compaction, newer and smaller SSTables are successively merged into older and larger SSTables. In leveled compaction, the key range is split up into smaller SSTables and older data is moved into separate “levels,” which allows the compaction to proceed more incrementally and use less disk space. — location: [2605](kindle://book?action=open&asin=B06XPJML5D&location=2605) ^ref-47816

---

B-Trees — location: [2617](kindle://book?action=open&asin=B06XPJML5D&location=2617) ^ref-16052

---

B-trees have stood the test of time very well. They remain the standard index implementation in almost all relational databases, and many nonrelational databases use them too. — location: [2626](kindle://book?action=open&asin=B06XPJML5D&location=2626) ^ref-47635

---

If you want to add a new key, you need to find the page whose range encompasses the new key and add it to that page. If there isn’t enough free space in the page to accommodate the new key, it is split into two half-full pages, and the parent page is updated to account for the new subdivision of key ranges—see — location: [2649](kindle://book?action=open&asin=B06XPJML5D&location=2649) ^ref-1240

---

This algorithm ensures that the tree remains balanced: a B-tree with n keys always has a depth of O(log n). — location: [2656](kindle://book?action=open&asin=B06XPJML5D&location=2656) ^ref-64894

---

In order to make the database resilient to crashes, it is common for B-tree implementations to include an additional data structure on disk: a write-ahead log (WAL, also known as a redo log). This is an append-only file to which every B-tree modification must be written before it can be applied to the pages of the tree itself. — location: [2675](kindle://book?action=open&asin=B06XPJML5D&location=2675) ^ref-56690

---

This effect—one write to the database resulting in multiple writes to the disk over the course of the database’s lifetime—is known as write amplification. It is of particular concern on SSDs, — location: [2732](kindle://book?action=open&asin=B06XPJML5D&location=2732) ^ref-44815

---

The main difference is that in a secondary index, the indexed values are not necessarily unique; — location: [2794](kindle://book?action=open&asin=B06XPJML5D&location=2794) ^ref-26740

---

In some situations, the extra hop from the index to the heap file is too much of a performance penalty for reads, so it can be desirable to store the indexed row directly within an index. This is known as a clustered index. — location: [2811](kindle://book?action=open&asin=B06XPJML5D&location=2811) ^ref-48083

---

The most common type of multi-column index is called a concatenated index, which simply combines several fields into one key by appending one column to another (the index definition specifies in which order the fields are concatenated). — location: [2831](kindle://book?action=open&asin=B06XPJML5D&location=2831) ^ref-59207

---

Full-text search and fuzzy indexes — location: [2867](kindle://book?action=open&asin=B06XPJML5D&location=2867) ^ref-54803

---

in Lucene, the in-memory index is a finite state automaton over the characters in the keys, similar to a trie [38]. This automaton can be transformed into a Levenshtein automaton, which supports efficient search for words within a given edit distance — location: [2884](kindle://book?action=open&asin=B06XPJML5D&location=2884) ^ref-62985

---

Products such as VoltDB, MemSQL, and Oracle TimesTen are in-memory databases with a relational model, — location: [2913](kindle://book?action=open&asin=B06XPJML5D&location=2913) ^ref-61286

---

Besides performance, another interesting area for in-memory databases is providing data models that are difficult to implement with disk-based indexes. For example, Redis offers a database-like interface to various data structures such as priority queues and sets. — location: [2926](kindle://book?action=open&asin=B06XPJML5D&location=2926) ^ref-6350

---

Comparing characteristics of transaction processing versus analytic systems Property Transaction processing systems (OLTP) Analytic systems (OLAP) Main read pattern Small number of records per query, fetched by key Aggregate over large number of records Main write pattern Random-access, low-latency writes from user input Bulk import (ETL) or event stream Primarily used by End user/customer, via web application Internal analyst, for decision support What data represents Latest state of data (current point in time) History of events that happened over time Dataset size Gigabytes to terabytes Terabytes to petabytes — location: [2975](kindle://book?action=open&asin=B06XPJML5D&location=2975) ^ref-11375

---

A data warehouse, by contrast, is a separate database that analysts can query to their hearts’ content, without affecting OLTP operations — location: [3005](kindle://book?action=open&asin=B06XPJML5D&location=3005) ^ref-32216

---

Column-Oriented Storage — location: [3101](kindle://book?action=open&asin=B06XPJML5D&location=3101) ^ref-59955

---

The idea behind column-oriented storage is simple: don’t store all the values from one row together, but store all the values from each column together instead. — location: [3139](kindle://book?action=open&asin=B06XPJML5D&location=3139) ^ref-32212

---

column-oriented storage often lends itself very well to compression. — location: [3160](kindle://book?action=open&asin=B06XPJML5D&location=3160) ^ref-49434

---

Fay Chang, Jeffrey Dean, Sanjay Ghemawat, et al.: “Bigtable: A Distributed Storage System for Structured Data,” at 7th USENIX Symposium on Operating System Design and Implementation (OSDI), November 2006. — location: [3367](kindle://book?action=open&asin=B06XPJML5D&location=3367) ^ref-9792

---

Patrick O’Neil, Edward Cheng, Dieter Gawlick, and Elizabeth O’Neil: “The Log-Structured Merge-Tree (LSM-Tree),” Acta Informatica, volume 33, number 4, pages 351–385, June 1996. doi:10.1007/s002360050048 — location: [3371](kindle://book?action=open&asin=B06XPJML5D&location=3371) ^ref-12712

---

Adrien Grand: “What Is in a Lucene Index?,” at Lucene/Solr Revolution, November 14, 2013. — location: [3378](kindle://book?action=open&asin=B06XPJML5D&location=3378) ^ref-47332

---

Deepak Kandepet: “Hacking Lucene—The Index Format,” hackerlabs.github.io, October 1, 2011. — location: [3381](kindle://book?action=open&asin=B06XPJML5D&location=3381) ^ref-39606

---

Klaus U. Schulz and Stoyan Mihov: “Fast String Correction with Levenshtein Automata,” International Journal on Document Analysis and Recognition, volume 5, number 1, pages 67–85, November 2002. doi:10.1007/s10032-002-0082-8 — location: [3458](kindle://book?action=open&asin=B06XPJML5D&location=3458) ^ref-53867

---

Backward compatibility Newer code can read data that was written by older code. Forward compatibility Older code can read data that was written by newer code. — location: [3575](kindle://book?action=open&asin=B06XPJML5D&location=3575) ^ref-848

---

Apache Avro [20] is another binary encoding format that is interestingly different from Protocol Buffers and Thrift. — location: [3831](kindle://book?action=open&asin=B06XPJML5D&location=3831) ^ref-62043

---

The writer’s schema and the reader’s schema — location: [3875](kindle://book?action=open&asin=B06XPJML5D&location=3875) ^ref-854

---

Thrift and Protocol Buffers rely on code generation: after a schema has been defined, you can generate code that implements this schema in a programming language of your choice. This is useful in statically typed languages such as Java, C++, or C#, — location: [3964](kindle://book?action=open&asin=B06XPJML5D&location=3964) ^ref-22455

---

Avro provides optional code generation for statically typed programming languages, but it can be used just as well without any code generation. — location: [3972](kindle://book?action=open&asin=B06XPJML5D&location=3972) ^ref-32964

---

They can be much more compact than the various “binary JSON” variants, since they can omit field names from the encoded data. The schema is a valuable form of documentation, and because the schema is required for decoding, you can be sure that it is up to date (whereas manually maintained documentation may easily diverge from reality). Keeping a database of schemas allows you to check forward and backward compatibility of schema changes, before anything is deployed. For users of statically typed programming languages, the ability to generate code from the schema is useful, since it enables type checking at compile time. — location: [4004](kindle://book?action=open&asin=B06XPJML5D&location=4004) ^ref-47449

---

However, there is an additional snag. Say you add a field to a record schema, and the newer code writes a value for that new field to the database. Subsequently, an older version of the code (which doesn’t yet know about the new field) reads the record, updates it, and writes it back. In this situation, the desirable behavior is usually for the old code to keep the new field intact, even though it couldn’t be interpreted. — location: [4045](kindle://book?action=open&asin=B06XPJML5D&location=4045) ^ref-8265

---

A database generally allows any value to be updated at any time. — location: [4055](kindle://book?action=open&asin=B06XPJML5D&location=4055) ^ref-54610

You might have an inconsistent record as a result

---

the five-year-old data will still be there, in the original encoding, unless you have explicitly rewritten it since then. This observation is sometimes summed up as data outlives code. — location: [4058](kindle://book?action=open&asin=B06XPJML5D&location=4058) ^ref-60712

---

take a snapshot of your database from time to time, say for backup purposes — location: [4073](kindle://book?action=open&asin=B06XPJML5D&location=4073) ^ref-19638

a backup might have an extremely old format as well

---

This way of building applications has traditionally been called a service-oriented architecture (SOA), more recently refined and rebranded as microservices architecture — location: [4111](kindle://book?action=open&asin=B06XPJML5D&location=4111) ^ref-37230

---

For RESTful APIs, common approaches are to use a version number in the URL or in the HTTP Accept header. For services that use API keys to identify a particular client, another option is to store a client’s requested API version on the server — location: [4269](kindle://book?action=open&asin=B06XPJML5D&location=4269) ^ref-54717

---

The actor model is a programming model for concurrency in a single process. — location: [4326](kindle://book?action=open&asin=B06XPJML5D&location=4326) ^ref-11984

---

Roy Thomas Fielding: “REST APIs Must Be Hypertext-Driven,” roy.gbiv.com, October 20 2008. — location: [4504](kindle://book?action=open&asin=B06XPJML5D&location=4504) ^ref-12731

---

[40] “OpenAPI Specification (fka Swagger RESTful API Documentation Specification) Version 2.0,” swagger.io, September 8, 2014. — location: [4516](kindle://book?action=open&asin=B06XPJML5D&location=4516) ^ref-46566

---

the strongest consistency models in common use, linearizability, — location: [9928](kindle://book?action=open&asin=B06XPJML5D&location=9928) ^ref-43177

---

This is the idea

behind linearizability [6] (also known as atomic consistency [7], strong consistency, immediate consistency, or external consistency [8]). — location: [9941](kindle://book?action=open&asin=B06XPJML5D&location=9941) ^ref-15148

---

> [!INFO] See
> [Martin Kleppmann](../zettel/kleppmann-martin.md)
