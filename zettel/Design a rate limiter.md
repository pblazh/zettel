2022-08-0115:48
tags: #task

# Design a rate limiter

## Placement:
- On the client
	- Unreliable
- On the gateway
	- Flexible
	- Dependency on the third party
- On the server
	- Coupled

## Algorithms:
- Token bucket
>	To a bucket tokens are are added at some rate
>	Each request consumes one token
>	If there is no token in the bucket request is rejected
- Leaking bucket
>	FIFO with a throttled pop 
- Fixed window counter
> 	Split timeline into windows and assign counter to each window.
> 	Each request decrement the counter of a current window
> 	If counter of a current window is zero the request is dropped
- Sliding window algorithm
>	Log requests
>	For each request calculate window beginning 
>	Calculate the counter state
>	If counter is zero drop request

## Possible issues:
- Synchronisation
- Performance
- Accuracy


## Details

**Problem:** Design rate limiter — A rate limiter is a tool that monitors the number of requests per a window time a service agrees to allow. If the request count exceeds the number agreed by the service owner and the user (in a decided window time), the rate limiter blocks all the excess calls(say by throwing exceptions). The user can be a human or any other service(ex: in a micro service based architecture)

**Example:** A device with a specific ip address can only make 10 ticket bookings per minute to a show booking website. Or a service A can hit service B with a rate of at most 500 req/sec. All the excess requests get rejected.

For these use cases, using persistent memory stores like mysql is a bad idea because the time taken for disk seeks is high enough to hamper the rate limiter granularity. For instance, let’s say that we’re using a single mysql instance to store the request counts and mysql takes 1ms to process 1 request, which means we can achieve a throughput of 1000 req/sec. But a rate limiter using in-memory cache takes around 100nanosec(a main-memory access) to process 1 request, which implies a granularity of around 10Mreq/sec can be achieved.

**Various Levels:** There are different levels at which one can design rate limiters. Listing a few…

-   Rate limiter in a single machine, single threaded scenario
-   Rate limiter in a single machine, multi threaded scenario — Handling race conditions
-   Rate limiter in a distributed scenario —Distributed Cache Usage like redis
-   Rate limiter from client side —Prevent network calls from client to server for all the excess requests.

There are different designs to implement rate limiters, some of which are described below…

## **Fixed window counters**

-   This is a very rudimentary way to tackle the rate limiting problem
-   There is one bucket for each of the unit time window.
-   Each bucket maintains the count of number of requests in that particular window

For example, a rate limiter for a service that allows only 10 requests per an hour will have the data model like below. Here, the buckets are the windows of one hour, with values storing the counts of the requests seen in that hour.

```
{ "1AM-2AM": 7, "2AM-3AM": 8}
```

With the current model in the above example, if a new request is seen at 2:45AM, we get the count from the current bucket(2AM-3AM) which is 8 and verify that if processing one more request exceeds the permissible limit of 10, if that is the case, an exception is raised; if not(which is the case here), count of the bucket is incremented by unit(to 9) and the request is allowed to be processed. Only the counts of the current window are stored and older windows are deleted when a new window is created(i.e in the above case, if the hour changes, older bucket is deleted)

Space Complexity: O(1) — Storing the current window count

Time Complexity: O(1) — Get and simple atomic increment operation

## Pros

-   Easy to implement
-   Less memory footprint, ’cause all that is being done is storing the counts
-   Can use inbuilt concurrency with redis like technologies

## Cons

-   This in incorrect. Explanation: In the above case, if all the 7 requests in the 1AM-2AM bucket occurs from 1:30AM-2AM, and all the 8 requests from 2AM-3AM bucket occur from 2AM-2:30AM, then effectively we have 15(7 + 8) requests in the time range of 1:30AM-2:30AM, which is violating the condition of 10req/hr

## Sliding window logs

-   For every user, a queue of timestamps representing the times at which all the historical calls have occurred within the timespan of recent most window is maintained.
-   When ever a new request occurs, a check is made for any timestamps older than the window time and these are deleted as they are no longer relevant(Instead of doing this at every request, this step can also be done periodically after every ‘n’ mins or when a certain length of the queue is reached)
-   The new timestamp is appended to the user’s queue
-   If the number of elements in the queue is not more than that of the allowed count, the request is let through, else an exception is raised.

Space Complexity: O(Max requests seen in a window time) — Stores all the timestamps of the requests in a time window

Time Complexity: O(Max requests seen in a window time)— Deleting a subset of timestamps

## Pros

-   Works perfectly

## Cons

-   High memory footprint. All the request timestamps needs to be maintained for a window time, thus requires lots of memory to handle multiple users or large window times
-   High time complexity for removing the older timestamps

## Data Modelling

**In memory Design (Single machine with multiple threads)**

### In memory Design (Single machine with multiple threads)

```Python
import time
import threading
from collections import deque

class RequestTimestamps(object):

	# lock is for concurrency in a multi threaded system
	# 100 req/min translates to requests = 100 and windowTimeInSec = 60
	def __init__(self, requests, windowTimeInSec):
		self.timestamps = deque()
		self.lock = threading.Lock()
		self.requests = requests
		self.windowTimeInSec = windowTimeInSec

	# eviction of timestamps older than the window time
	def evictOlderTimestamps(self, currentTimestamp):
		while len(self.timestamps) != 0 and (currentTimestamp - 
				self.timestamps[0] > self.windowTimeInSec):
			self.timestamps.popleft()

class SlidingWindowLogsRateLimiter(object):
	
	def __init__(self):
		self.lock = threading.Lock()
		self.ratelimiterMap = {}

	# Default of 100 req/minute
	# Add a new user with a request rate
	def addUser(self, userId, requests=100, windowTimeInSec=60):
		# hold lock to add in the user-metadata map
		with self.lock:
			if userId in self.ratelimiterMap:
				raise Exception("User already present")
			self.ratelimiterMap[userId] = RequestTimestamps(requests, windowTimeInSec)

	# Remove a user from the ratelimiter
	def removeUser(self, userId):
		with self.lock:
			if userId in self.ratelimiterMap:
				del self.ratelimiterMap[userId]

	# gives current time epoch in seconds
	@classmethod
	def getCurrentTimestampInSec(cls):
		return int(round(time.time()))

	# Checks if the service call should be allowed or not
	def shouldAllowServiceCall(self, userId):
		with self.lock:
			if userId not in self.ratelimiterMap:
				raise Exception("User is not present. Please white \
					list and register the user for service")
		userTimestamps = self.ratelimiterMap[userId]
		with userTimestamps.lock:
			currentTimestamp = self.getCurrentTimestampInSec()
			# remove all the existing older timestamps
			userTimestamps.evictOlderTimestamps(currentTimestamp)
			userTimestamps.timestamps.append(currentTimestamp)
			if len(userTimestamps.timestamps) > userTimestamps.requests:
				return False
			return True
```


The following solutions use redis based pipelines which provide ways to use optimistic locking in redis. One can go through [redis transactions](https://redis.io/topics/transactions), to get a gist of concurrency in redis. _The below data modelling is optional._

### Sliding Window Logs — Redis Design
```Python
import time
import redis

# redis connection
def get_connection(host="127.0.0.1", port="6379", db=0):
	connection = redis.StrictRedis(host=host, port=port, db=db)
	return connection

class SlidingWindowLogRatelimiter(object):

	"""
	representation of data stored in redis
	metadata
	--------
	"userid_metadata": {
            "requests": 2,
	    "window_time": 30
	}
	
	timestamps
	----------
	"userid_timestamps": sorted_set([
	    "ts1": "ts1",
	    "ts2": "ts2"
	])
	"""
	REQUESTS = "requests"
	WINDOW_TIME = "window_time"
	METADATA_SUFFIX = "_metadata"
	TIMESTAMPS = "_timestamps"
	INF = 9999999999

	def __init__(self):
		self.con = get_connection()

	# timestamp in seconds
	@classmethod
	def getCurrentTimestampInSec(cls):
		return int(round(time.time()))

	# Adds a new user's rate of requests to be allowed
	def addUser(self, userId, requests=100, windowTimeInSec=60):
		self.con.hmset(userId + self.METADATA_SUFFIX, {
			self.REQUESTS: requests,
			self.WINDOW_TIME: windowTimeInSec
		})

	# get the user metadata storing the number of requests per window time
	def getRateForUser(self, userId):
		val = self.con.hgetall(userId + self.METADATA_SUFFIX)
		if val is None:
			raise Exception("Un-registered user: " + userId)
		return int(val[self.REQUESTS]), int(val[self.WINDOW_TIME])

	# Removes a user's metadata and timestamps
	def removeUser(self, userId):
		self.con.delete(userId + self.METADATA_SUFFIX, userId + self.TIMESTAMPS)

	# Atomically add an element to the timestamps and return the total number of requests
	# in the current window time. 
	def addTimeStampAtomicallyAndReturnSize(self, userId, timestamp):
		# Transaction holds an optimistic lock over the redis entries userId + self.METADATA_SUFFIX 
		# and userId + self.TIMESTAMPS. The changes in _addNewTimestampAndReturnTotalCount
		# are committed only if none of these entries get changed through out
		_, size = self.con.transaction(
			lambda pipe: self._addNewTimestampAndReturnTotalCount(userId, timestamp, pipe),
			userId + self.METADATA_SUFFIX, userId + self.TIMESTAMPS
		)
		return size
	
	def _addNewTimestampAndReturnTotalCount(self, userId, timestamp, redisPipeline):
		# A two element array with first one representing success of adding an element into
		# sorted set and other as the count of the sorted set is returned by this method
		redisPipeline.multi()
		redisPipeline.zadd(userId + self.TIMESTAMPS, timestamp, timestamp)
		redisPipeline.zcount(userId + self.TIMESTAMPS, 0, self.INF)

	# decide to allow a service call or not
	# we use sorted sets datastructure in redis for storing our timestamps. 
	# For more info, visit https://redis.io/topics/data-types
	def shouldAllowServiceCall(self, userId):
		maxRequests, unitTime = self.getRateForUser(userId)
		currentTimestamp = self.getCurrentTimestampInSec()
		# evict older entries 
		oldestPossibleEntry = currentTimestamp - unitTime
		# removes all the keys from start to oldest bucket
		self.con.zremrangebyscore(userId + self.TIMESTAMPS, 0, oldestPossibleEntry)
		currentRequestCount = self.addTimeStampAtomicallyAndReturnSize(
			userId, currentTimestamp
		)
		print currentRequestCount, maxRequests
		if currentRequestCount > maxRequests:
			return False
		return True
```

## Sliding window counters

-   This is a hybrid of Fixed Window Counters and Sliding Window logs
-   The entire window time is broken down into smaller buckets. The size of each bucket depends on how much elasticity is allowed for the rate limiter
-   Each bucket stores the request count corresponding to the bucket range.

For example, in order to build a rate limiter of 100 req/hr, say a bucket size of 20 mins is chosen, then there are 3 buckets in the unit time

For a window time of 2AM to 3AM, the buckets are

```
{ "2AM-2:20AM": 10, "2:20AM-2:40AM": 20, "2:40AM-3:00AM": 30}
```

If a request is received at 2:50AM, we find out the total requests in last 3 buckets including the current and add them, in this case they sum upto 60 (<100), so a new request is added to the bucket of 2:40AM–3:00AM giving…

```
{ "2AM-2:20AM": 10, "2:20AM-2:40AM": 20, "2:40AM-3:00AM": 31}
```

**Note:** This is not a completely correct, for example: At 2:50, a time interval from 1:50 to 2:50 should be considered, but in the above example the first 10 mins isn’t considered and it may happen that in this missed 10 mins, there might’ve been a traffic spike and the request count might be 100 and hence the request is to be rejected. But by tuning the bucket size, we can reach a fair approximation of the ideal rate limiter.

Space Complexity: O(number of buckets)

Time Complexity: O(1) — Fetch the recent bucket, increment and check against the total sum of buckets(can be stored in a totalCount variable).

## Pros

-   No large memory footprint as only the counts are stored

## Cons

-   Works only for not-so-strict look back window times, especially for smaller unit times

## Data Modelling

### Sliding Window Counters — **Single machine with multiple threads**

```Python
import time
import threading

class RequestCounters(object):
	# Every window time is broken down to 60 parts
	# 100 req/min translates to requests = 100 and windowTimeInSec = 60
	def __init__(self, requests, windowTimeInSec, bucketSize=10):
		self.counts = {}
		self.totalCounts = 0
		self.requests = requests
		self.windowTimeInSec = windowTimeInSec
		self.bucketSize = bucketSize
		self.lock = threading.Lock()

	# Gets the bucket for the timestamp
	def getBucket(self, timestamp):
		factor = self.windowTimeInSec / self.bucketSize
		return (timestamp // factor) * factor

	# Gets the bucket list corresponding to the current time window
	def _getOldestvalidBucket(self, currentTimestamp):
		return self.getBucket(currentTimestamp - self.windowTimeInSec)

	# Remove all the older buckets that are not relevant anymore
	def evictOlderBuckets(self, currentTimestamp):
		oldestValidBucket = self._getOldestvalidBucket(currentTimestamp)
		bucketsToBeDeleted = filter(
			lambda bucket: bucket < oldestValidBucket, self.counts.keys())
		for bucket in bucketsToBeDeleted:
			bucketCount = self.counts[bucket]
			self.totalCounts -= bucketCount
			del self.counts[bucket]

class SlidingWindowCounterRateLimiter(object):
	def __init__(self):
		self.lock = threading.Lock()
		self.ratelimiterMap = {}

	# Default of 100 req/minute
	# Add a new user with a request rate
	# If a request from un-registered user comes, we throw an Exception
	def addUser(self, userId, requests=100, windowTimeInSec=60):
		with self.lock:
			if userId in self.ratelimiterMap:
				raise Exception("User already present")
			self.ratelimiterMap[userId] = RequestCounters(requests, windowTimeInSec)

	def removeUser(self, userId):
		with self.lock:
			if userId in self.ratelimiterMap:
				del self.ratelimiterMap[userId]

	@classmethod
	def getCurrentTimestampInSec(cls):
		return int(round(time.time()))

	def shouldAllowServiceCall(self, userId):
		with self.lock:
			if userId not in self.ratelimiterMap:
				raise Exception("User is not present")
		userTimestamps = self.ratelimiterMap[userId]
		with userTimestamps.lock:
			currentTimestamp = self.getCurrentTimestampInSec()
			# remove all the existing older timestamps
			userTimestamps.evictOlderBuckets(currentTimestamp)
			currentBucket = userTimestamps.getBucket(currentTimestamp)
			userTimestamps.counts[currentBucket] = userTimestamps.counts.
				get(currentBucket, 0) + 1
			userTimestamps.totalCounts += 1
			if userTimestamps.totalCounts > userTimestamps.requests:
				return False
			return True
```

### Sliding Window Counters — Redis Design
```Python
import time
import redis

# redis connection
def get_connection(host="127.0.0.1", port="6379", db=0):
	connection = redis.StrictRedis(host=host, port=port, db=db)
	return connection

class SlidingWindowCounterRateLimiter(object):

	"""
	representation of data stored in redis
	metadata
	--------
	"userid_metadata": {
            "requests": 2,
	    "window_time": 30
	}
	
	counts
	-------
	"userid_counts": {
	    "bucket1": 2,
	    "bucket2": 3
	}
	"""
	REQUESTS = "requests" # key in the metadata representing the max number of requests
	WINDOW_TIME = "window_time" # key in the metadata representing the window time
	METADATA_SUFFIX = "_metadata" # metadata suffix
	COUNTS = "_counts" # count buckets suffix
	
	def __init__(self, bucketSize=10):
		# bucket size can be coarser than 10 sec based on the window size.
		self.bucketSize = bucketSize # in seconds
		self.con = get_connection()

	# current timestamp in seconds.
	@classmethod
	def getCurrentTimestampInSec(cls):
		return int(round(time.time()))	

	def getBucket(self, timestamp, windowTimeInSec):
		factor = windowTimeInSec / self.bucketSize
		return (timestamp // factor) * factor

	# Adds a new user's rate of requests to be allowed.
	# using redis hashes to store the user metadata.
	def addUser(self, userId, requests=100, windowTimeInSec=60):
		# TODO: Make sure that the given windowTimeInSec is a multiple of bucketSize
		self.con.hmset(userId + self.METADATA_SUFFIX, {
			self.REQUESTS: requests,
			self.WINDOW_TIME: windowTimeInSec
		})

	# Get the user metadata storing the number of requests per window time.
	def getRateForUser(self, userId):
		val = self.con.hgetall(userId + self.METADATA_SUFFIX)
		if val is None:
			raise Exception("Un-registered user: " + userId)
		return int(val[self.REQUESTS]), int(val[self.WINDOW_TIME])
	
	# Removes a user's metadata and timestamps.
	def removeUser(self, userId):
		self.con.delete(userId + self.METADATA_SUFFIX, userId + self.COUNTS)

	# Atomically increments hash key val by unit and returns. Uses optimistic locking
	# over userId + self.COUNTS redis key.
	def _incrementAHashKeyValByUnitAmotically(self, userId, bucket, redisPipeline):
		# A two element array with first one representing success of updating the
		# bucket value and other giving a list of all the values(counts) of the buckets.
		count = redisPipeline.hmget(userId + self.COUNTS, bucket)[0]
		if count is None:
			count = 0
		currentBucketCount = int(count)
		redisPipeline.multi()
		redisPipeline.hmset(userId + self.COUNTS, {bucket: currentBucketCount + 1})
		redisPipeline.hvals(userId + self.COUNTS)	

	# Deciding if the rate has been crossed.
	# we're using redis hashes to store the counts.
	def shouldAllowServiceCall(self, userId):
		allowedRequests, windowTime = self.getRateForUser(userId)
		# evict older entries
		allBuckets = map(int, self.con.hkeys(userId + self.COUNTS))
		currentTimestamp = self.getCurrentTimestampInSec()
		oldestPossibleEntry = currentTimestamp - windowTime
		bucketsToBeDeleted = filter(
			lambda bucket: bucket < oldestPossibleEntry, allBuckets)
		if len(bucketsToBeDeleted) != 0:
			self.con.hdel(userId + self.COUNTS, *bucketsToBeDeleted)
		currentBucket = self.getBucket(currentTimestamp, windowTime)
		# transaction holds an optimistic lock over the redis entries
		# userId + self.METADATA_SUFFIX, userId + self.COUNTS.
		# The changes in _incrementAHashKeyValByUnitAmotically are committed only 
		# if none of these entries get changed.
		_, requests = self.con.transaction(
		    lambda pipe: self.
			_incrementAHashKeyValByUnitAmotically(userId, currentBucket, pipe),
    		    userId + self.COUNTS, userId + self.METADATA_SUFFIX
		)
		if sum(map(int, requests)) > allowedRequests:
			return False
		return True
```