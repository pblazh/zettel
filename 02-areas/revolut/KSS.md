---
aliases: 
tags: 
created: 2025.03.20 09:11
updated: 2025.03.21 03:51
---

# Vision-WEB KSS

## Architecture

### Front

- Host application SSO / Demo app
- Web-KYC application

### Back

- host application backend (demo-web-api)
- vision-web-api
- vision-token-api

## Attack vectors

- Use emulators / camera applications
- Inject / execute code to modify behaviour of application
- Download code and create a modified version
- MitM
- Fishing

## Security measures

### Generic measures

- Code of application is obfuscated
	- shell application seed is rotated every build
	- crypto bundle seed is rotated every session
	- obfuscated code is locked for a domain
- CSP applied so you can not execute only code loaded from our subdomain
- There is a basic check for unsupported browsers
- All the requests are additionally validated on vision-web-api service
	- token
	-

### Fishing prevention

1. Whenever verification is started and new token is stored alongside the token also meta information stored. **Time, location, browser and source application**

   When QR is scanned and user opens the web-kyc app. They could see that info.

2. When verification is submitted token is explicitly invalidated so no future QR scans are possible


> [!TODO]
> - Introduce a new token state and invalidate verification token not on submission completion but on a beginning of a journey
> - Lock started attempt to a browser

### Timing attempts

- We substitute verification token (1h TTL) with the ephemeral token (30sec TTL)
- Unique secrets for each session with 60sec TTL
- Whenever short token is consumed we block verification token forever

### Delaying attempts

All the requests from the client are accepted on the backend and 200 status is returned. If on any step error or un-appropriate behaviour is detected the result is stored and only on the last step clients receives an error. This way is much harder to figure out what exact request caused a final rejection.

The only exception is debugger protection which cause a immediate application reload.

### Encryption

- Secrets are generated on a server for every session and stored in the DB
	- encryption key
	- salt
	- signature
- Secrets TTL is 60sec
- All requests bodies are encrypted with AES with a new IV for every request
- Images a sent unencrypted but SHA256 check sum is calculated and placed into an encrypted payload
- payload is stored as uint8 array, base-128-ed, compressed and then encrypted

### Secrets delivery

- Whenever new session started secrets are generated and stored.
- Then client requests a random static image.
- At that point back takes a crypto bundle JS file injects secrets as variable values

- strong obfuscate it, ensuring secrets are placed and split differently for every request
- serve it with an image format mime type
- on a client source code is read, evaluated and injected into an AST

> [!TODO]
> store code and secrets in as a custom block inside a real JPEG file

### Steganography

Whenever foto is shoot. We draw it over a canvas and encode as a JPEG.

> *OBSOLETE* Encode signature using 7bit ASCII as relative lightness of corresponding pixels. Changed an approach as this method failed on low level noisy cameras in bad lightness conditions

After that read it as a binary and inject a signature message loaded with secrets

- Variable length block separated by markers
- ie **0xFFDB** is a beginning of a quantisation table

> [!TODO]
> Use different markers and position for every image

### Debugger detection

When application started an additional thread is spawned which in an infinite loop exchanges messages with the main thread with a few seconds pause between messages.

There is a breakpoint set meed loop. So if debugger attached that additional thread stops and main thread do not receive respons on a ping message and triggers **debugged** event.

As there is a possibility to tell debugger to ignore breakpoints another technique is run in parallel. A deeply nested object of random data is created and sent to the debugger console with an instruction to present it as a table. We found that if debugger is detached that instruction is NOOP and time of execution differs significantly.

Whenever debugger was detected we dumped a lot of garbage to console and then clear it. So all the potential messages disappear. After that page is reloaded from scratch on a route with an error message. This way attached debugger lost connection.

### Runtime reports

We record key characteristics of a runtime and whenever they changed send them to web-api

- user-agent
- attached media devices (known camera applications name their camera differently)
- os, cpu, platform
- screen characteristics
- OpenGL vendor and renderer
- max touchpoints

Each time they sent. Report is validated and result of validation is stored.

- If device characteristics corresponds to a real device not an emulator
- If device characteristics hadn't changed mid session
- validate front/back cameras fingerprints
- Once rejected stays rejected forever

#### TODO

> [!TODO]
>   - Instead of relaying on checks introduce some behavioural checks
>    	- Ask to press 3 points on a screen
>    	- etc
>    - Record and analyse more characteristics
>    	- Proximity sensor
>    	- Giroscope
>    	- etc
>    - Introduce fingerprinting so blocked device stays blocked for ever
>    	- Tried SEON but it interfered with our runtime reports and not flexible enough
>    	- Replace with own solution. ThumbmarkJs

### Camera injection validation

We found that all the emulators have limited abilities when it comes about multiple cameras or handling a non standard camera requests.

- We ask not a standard resolution multiple times and then crop video to the content.
	- On the emulators we tried it resulted in heavily stretched video
- As a first step we snap two frames from the front and back cameras as fast as possible.
	- Then for each snapshot we calculate
		- **Grayscale histogram** (256 lines)
		- **Full spectrogram**. Frequencies distribution. Fourier transform
	- Those signatures Base6-128-ed and run-length encoded
	- And send to the backend
- On the backend during runtime verification we calculate
	- **Mean Squared Error** (MSE) of histograms
	- **Cosine Similarity** between frequency vectors
		- If some of them above threshold runtime is rejected

> [!TODO]
>  - Use media-stream snapshots instead of canvas where it's supported to utilise EXIF information
>  - Where supported utilise additional camera constraints, like zoom, exposure etc
