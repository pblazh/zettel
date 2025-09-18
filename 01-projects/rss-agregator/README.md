Nice — that feature set is perfect for a compact, useful RSS aggregator with real-world value. Below I’ll give you a full technical design (microservice boundaries, data model, APIs, libraries, infra choices) and a week-by-week development plan so you can finish an MVP in about a month.

I assume you want a small, single-deployable system of cooperating microservices (containerized), JWT auth, Postgres for persistent data, S3 for article blobs, and a message-broker for decoupling fetching + processing. If you want purely AWS or GCP specifics, I’ll include both options where relevant.

1 — High-level architecture (microservices)

Keep services small and independent. Minimal set:

Auth Service

Handles signup/login, JWT issuance, basic user profile.

Stores user credentials (bcrypt) and preferences (e.g., timezone).

Subscription Service

Stores user subscriptions (feed URLs), user-defined topics/keyword-lists, mapping of topics → output RSS feeds.

Provides REST API for CRUD on subscriptions and topics.

Fetcher / Crawler Service

Periodically fetches input RSS feeds (polling scheduler).

Emits raw feed items to the message bus for processing.

Optionally follows article links to fetch full article HTML.

Processor / Filter Service

Consumes raw feed items, extracts article text, cleans it (readability), applies filters (keyword/topic matching), deduplicates, computes content hash.

If article passes user/topic criteria, writes metadata to DB and stores article content in object storage, then publishes an event to aggregator service.

Aggregator / RSS Output Service

Maintains output RSS feeds per user/topic (on-demand generation + cache).

Serves the public/private RSS endpoint(s).

Read-tracking Service (or part of Subscription Service)

Receives "mark read" events from client, stores per-user read status, used to avoid re-surfacing, and included in processor logic to skip already-read items.

Admin / Scheduler Service (optional)

Orchestrates periodic fetch jobs (or use external scheduler like Cloud Scheduler). Tracks last fetch times, number of errors, etc.

Supporting infra:

Message broker: NATS or RabbitMQ (lightweight). Or AWS SQS + SNS.

Database: PostgreSQL for relational data (users, subs, topics, items metadata, read status).

Object storage: S3 / GCS for raw article HTML or full-text content (if you want to store).

Cache: Redis for output RSS caching and rate-limiting.

Monitoring: Prometheus + Grafana or Cloud monitoring.

CI/CD: GitHub Actions.

2 — Data model (core tables/entities)

Simplified Postgres schema (important fields):

users

id (uuid), email, password_hash, created_at

feeds

id (uuid), url, title, last_fetched_at, etag, last_modified

user_subscriptions

id, user_id, feed_id, created_at

topics

id, user_id, name, keywords jsonb (["ai","gpt","chatgpt"]), match_type (any/all/regex), created_at

topic_subscriptions

id, topic_id, feed_id (optional), created_at

(This lets a topic combine articles from many feeds; alternatively topic can be global and match across all user subscriptions.)

raw_items

id, feed_id, guid, link, title, published_at, fetched_at, raw_xml (text), hash

articles

id, raw_item_id, canonical_url, title, summary, content_s3_key, content_text (indexed), content_hash, extracted_at

article_matches

id, article_id, topic_id, score, matched_keywords jsonb, matched_at

user_reads

id, user_id, article_id, read_at

Notes:

Use UUID primary keys.

Index content_text using full-text search (Postgres tsvector) for keyword searches.

article_matches stores the reason an article was added to a topic output RSS.

3 — Message flow & deduplication

Flow:

Scheduler triggers fetcher to poll feed URL.

Fetcher parses feed (gofeed), creates raw_item if new (use guid + link + content_hash to dedupe).

Fetcher publishes raw_item event to broker.

Processor consumes event, optionally fetches article link (colly or http + go-readability), extracts full text, computes hash.

Processor checks user topics to determine matches (keyword matching / fuzzy matching). For each matching topic, create article_match.

If match created, write articles metadata, store content to S3/GCS, and notify aggregator to refresh caches.

Aggregator serves topic RSS by querying article_matches for the topic, filtering out user_reads for that requesting user, and producing RSS XML.

Dedup:

Primary dedupe: (feed_id, guid) and content_hash.

Cross-feed dedupe: canonical URL normalized + content_hash; if same canonical/cross-source, dedupe to single article and attach multiple feed references.

4 — Filtering & article extraction

Feed-parsing: github.com/mmcdole/gofeed

Article extraction: github.com/go-shiori/go-readability (extract main content); fallback to goquery / colly for scraping meta tags.

Text cleanup: strip HTML, normalize whitespace, lowercase.

Matching strategies:

Simple keyword match (case-insensitive substring) — fast.

Full-text search with weights (Postgres tsvector) for ranking.

Optional: stemming or lemmatization with snowball/bleve for better matches.

Optional: regex matching if user supplies regex in topic.

Scoring:

Count of matched keywords, match in title > body weighting.

Optionally threshold to decide whether to include in topic output RSS.

5 — APIs (REST, JWT auth)

Auth service endpoints:

POST /signup → {email, password}

POST /login → returns JWT

Subscription service:

GET /feeds (list user subscriptions)

POST /feeds {url}

DELETE /feeds/{id}

Topics:

GET /topics

POST /topics {name, keywords:["x","y"], match_type:"any"|"all"|"regex"}

PUT /topics/{id}

DELETE /topics/{id}

Read-tracking:

POST /articles/{id}/read — mark read for auth user

GET /articles?topic_id=...&unread_only=true — retrieve list

Output RSS (public or token-protected):

GET /rss/topic/{topic_id}.xml — accepts private token or uses JWT; returns RSS XML aggregated from multiple feeds for that topic. Cache this for e.g. 5–15 minutes.

Admin/Fetch status:

GET /admin/fetch-status — shows errors, queue lengths, last fetch times.

6 — Tech stack (Go libs & infra)

Go libraries:

HTTP framework: chi or gin (I prefer chi for small microservices).

RSS parsing: github.com/mmcdole/gofeed

Web scraping/readability: github.com/go-shiori/go-readability, github.com/PuerkitoBio/goquery, github.com/gocolly/colly

DB driver: github.com/jackc/pgx/v5 + sqlx or ent (ORM). sqlx keeps it simple.

Message broker client: NATS (github.com/nats-io/nats.go) or RabbitMQ (github.com/streadway/amqp).

JWT: github.com/golang-jwt/jwt/v5

Logging: zap or zerolog

Migrations: golang-migrate/migrate

Testing: stretchr/testify

Content hashing: crypto/sha256

Full-text search: use Postgres tsvector or add bleve (local) — start with Postgres.

Infra choices (AWS / GCP):

AWS Minimal:

RDS Postgres

S3 for article storage

ECS Fargate or Cloud Run equivalent? (Cloud Run is GCP — AWS: ECS Fargate or EKS)

SNS/SQS or use NATS in a small EC2 container

CloudWatch for logs; AWS Secrets Manager for secrets

Use AWS Lambda + CloudWatch Events if you prefer serverless fetcher (but keep as service for simplicity)

GCP Minimal:

Cloud SQL (Postgres)

Cloud Storage

Cloud Run for services

Cloud Scheduler + Pub/Sub to trigger fetches

Cloud Monitoring for metrics

Use Docker + GitHub Actions to build and push images. For infra-as-code: Terraform (optional for quick MVP do manual console).

7 — Security & privacy

Store password hashes with bcrypt.

JWT with short-ish expiry + refresh token capability if needed.

Rate-limit feed adding to prevent abuse.

Validate and sanitize HTML when storing or serving.

Ensure S3/GCS objects are private; serve via signed URLs if needed.

If providing public RSS, allow per-topic tokens (API Key) so users can share their topic feed without exposing account.

8 — Development plan — 4-week sprint (MVP)

Goal: finish a working MVP in ~4 weeks. Each week broken into tasks (assumes ~20–30 hours/week). If you have more time, shift things earlier.

Week 0 (prep, day 0): Repo + skeleton

Initialize monorepo (or multiple repos) with services/ folder.

Setup GitHub repo, Dockerfile template, Makefile, CI pipeline stub.

Create Postgres dev db (local Docker).

Create empty docker-compose for local dev: Postgres, Redis, NATS/RabbitMQ.

Week 1 (Core: auth, subscriptions, feed parsing)

Day 1–2: Implement Auth Service (signup/login, JWT).

Unit tests for auth flows.

Day 3–5: Subscription Service API

CRUD for feeds, store feed metadata (title, url).

Hook in gofeed for feed parsing endpoint (manual trigger).

Day 5: Add small web UI or Postman collection for manual testing (optional).

Deliverable end of week 1: Users can sign up and add feed URLs; server can parse feeds and list items.

Week 2 (Fetcher + message bus + processor skeleton)

Day 1–2: Add message broker (NATS or RabbitMQ) to docker-compose and code.

Day 2–4: Implement Fetcher service

Polling scheduler (simple goroutine + time.Ticker) or accept scheduled fetch jobs via message broker.

Parse feed, store raw_items in DB, publish raw_item_created event.

Handle HTTP caching headers (ETag, Last-Modified).

Day 4–5: Implement Processor

Consume raw_item_created, extract article via go-readability (or just use feed content initially), compute hash.

Basic dedupe and store to articles.

Implement simple keyword matching against topics (start with topics seeded manually or per-user).

Add integration tests for fetch → process flow.

Deliverable end of week 2: Automated fetching and processing pipeline working locally, basic filtering.

Week 3 (Topics, Aggregator, Read-tracking)

Day 1–2: Implement Topics CRUD API and mapping of topics → feeds or global matching.

Day 2–4: Implement Aggregator service

Generate RSS XML for a given topic by querying article_matches.

Cache generated RSS in Redis for N minutes.

Support ?unread_only=true that filters against user_reads.

Day 4–5: Implement Read-tracking endpoints

POST /articles/{id}/read sets user_reads.

Processor should check user_reads when deciding to deliver (skip if user read).

Add client examples (curl) to mark-read and fetch RSS.

Deliverable end of week 3: Topics and output RSS works; user can mark articles read and RSS respects read flag.

Week 4 (Polish, deploy, docs, tests)

Day 1–2: Improve article extraction (follow links), readability extraction, and fallback strategies.

Day 2–3: Add dedupe across feeds (canonicalization, content_hash).

Day 3: Add basic frontend (optional) or a simple static UI (React) to manage subscriptions/topics and show sample RSS output.

Day 4: Prepare deployment scripts (Docker images, GitHub Actions CI to build & push).

Day 5: Deploy MVP to chosen cloud (AWS/GCP). Test end-to-end. Write README and usage docs.

Deliverable end of week 4: Deployed MVP; README with setup + usage; at least basic monitoring.

9 — Minimal viable feature set (MVP)

To finish quickly, aim for:

Auth + subscriptions CRUD

Polling fetcher (runs every N minutes)

Processor that extracts article text

Simple keyword matching per-topic

Aggregator that serves combined RSS per topic

Read tracking (so marked-read articles disappear)

Deploy to cloud with 1-2 services running

Advanced features that you can add later:

Per-user scoring & ML ranking

Fuzzy search / language detection

Web UI with infinite scroll

Email/Push notifications on matches

Per-user throttling / payment tiers

Full-text search indexing (Elasticsearch or Bleve)

Shared/public topics & discovery

10 — Implementation tips & pitfalls

Start with simple substring matching and expand to tsvector only when needed.

Be careful with HTML/JS when fetching article pages (avoid running JS; go-readability is usually enough). Avoid executing remote JS for security.

Politeness: respect robots.txt and rate-limit the same domain.

Use feed ETag/Last-Modified to avoid re-fetching everything.

Normalize URLs for canonicalization (remove tracking params).

Deduplicate aggressively — cross-feed duplicates are common.

Keep the fetcher idempotent: events might be re-delivered.

Log meaningful fetch failures (HTTP status, body size).

11 — Example API usage sequence (quick)

User signs up → JWT.

POST /feeds { url: "https://example.com/rss" }

POST /topics { name: "AI", keywords: ["ai","gpt","openai"] }

Fetcher polls the feed, processors extract article, match to topic → article_match created.

User requests GET /rss/topic/{topic_id}.xml → Aggregator returns RSS with matching items.

User reads an article in their reader and calls POST /articles/{id}/read → future RSS excludes that article for that user.

12 — Rough infra mapping (recommended quick deploy)

Cloud Run (GCP) or ECS Fargate (AWS) to run microservices (1 container per service).

Cloud SQL / RDS Postgres.

Cloud Storage / S3 for article content.

Pub/Sub (GCP) / SNS+SQS or NATS for message passing.

Cloud Scheduler (GCP) or EventBridge/Step Functions (AWS) or a cron inside the fetcher (for MVP keep inside service).

Redis for caching (Cloud Memorystore / Elasticache).

GitHub Actions for CI/CD.

13 — Time estimate recap (MVP)

Auth + Subscriptions + feed parsing: 4–6 days

Message bus + Fetcher + Processor basic: 6–8 days

Topics + Aggregator + read-tracking: 5–6 days

Polish + Deployment + Docs: 4–6 days
Total ~3–4 weeks if you work steadily—fits your one-month goal.

If you want, next I can:

produce a concrete GitHub project scaffold (Dockerfiles, docker-compose, sample main.go for one service),

or generate SQL migration files for the schema above,

or write the fetcher service code (starter) that polls a feed, parses it with gofeed, and pushes to NATS.

Which of those should I do next?
