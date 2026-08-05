---
created: 2024.07.15 09:36
updated: 2024.12.18 03:48
review_at: 2024.07.23
aliases:
  - 1:1
  - One to one
  - 1 to 1
tags:
  - note
---

# One to one with Dmitry

- Anti-fishing measures:
	- - local network check:
		- timing????
	- dynamic QR:
		- super painful for majority of users
	- registering a device:
		- has to be done on the SSO side
-  Runtime reports and Lumia
- ATM:
	- using camera directly
		- not clear if it gives any quality improvements
		- Depth/IR sensors
- Retries:
	- retries when a new verification has to be done
- Security:
	- post-Ingenium improvements
	  
	  
	  
	  None of their attempts works, as the steps they succeeded in were not enough. But why not close those steps as well  

- 
- extracted frame to image comparison
- They were not scared by obfuscation as they said it's light. We could push it a bit harder, easy thing to do, just to test if it does not affect performance.
- They didn't find what data we collect about device except the user-agent, but just in case we could move this function in better protected file
- We expected fraudster play with code in runtime, instead they setup a man-in-the-middle proxy and substitute code completely. We could calculate a check-sum of the code file and make browser validate it.
- The tested poorly with BlueStacks emulator, we could do it better. We tested it before, but just in case it worth do it one more time perhaps
- We blocked console.log to make life of a fraudster more painful, but they used alerts instead. It's not a protection per se, but we block it as well

  
  
And yet another thing. They saw that we send images openly and were trying to substitute them. Didn't help as image is not enough, you have to replace the encrypted signature. And here I'm not sure. We  could encrypt image itself as well. But it it'll make performance worse and perhaps it acted as honey pot, and they were so glad that found an image, that didn't look in other places. Perhaps we should send an image and a signature in separate requests to make it even less visible that you have do modify both
