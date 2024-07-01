---
id: 83d38670-95c1-4172-a60a-9b7cb8727fda
---

# Crypto | Node.js v22.3.0 Documentation
#Omnivore

[Read on Omnivore](https://omnivore.app/me/crypto-node-js-v-22-3-0-documentation-1906d8006f6)
[Read Original](https://nodejs.org/api/crypto.html)

## Highlights

> <mark class="omni omni-yellow">const { createHmac } = require('node:crypto');const secret = 'abcdefg';const hash = createHmac('sha256', secret) .update('I love cupcakes') .digest('hex');</mark> [⤴️](https://omnivore.app/me/crypto-node-js-v-22-3-0-documentation-1906d8006f6#5c98e185-1096-43ee-8dee-1dc490786204) 

> <mark class="omni omni-yellow">const { scrypt, randomFill, createCipheriv, } = await import('node:crypto');const algorithm = 'aes-192-cbc';const password = 'Password used to generate key';// First, we'll generate the key. The key length is dependent on the algorithm. // In this case for aes192, it is 24 bytes (192 bits).scrypt(password, 'salt', 24, (err, key) => {if (err) throw err;// Then, we'll generate a random initialization vector randomFill(new Uint8Array(16), (err, iv) => {if (err) throw err;// Once we have the key and iv, we can create and use the cipher... const cipher = createCipheriv(algorithm, key, iv);let encrypted = ''; cipher.setEncoding('hex'); cipher.on('data', (chunk) => encrypted += chunk); cipher.on('end', () \=> console.log(encrypted)); cipher.write('some clear text data'); cipher.end(); }); });</mark> [⤴️](https://omnivore.app/me/crypto-node-js-v-22-3-0-documentation-1906d8006f6#5aa8aae8-c6f0-4ee4-9ba6-002dad9a7ad0) 

> <mark class="omni omni-yellow">import { createReadStream, createWriteStream, } from 'node:fs';import { pipeline, } from 'node:stream';const { scrypt, randomFill, createCipheriv, } = await import('node:crypto');const algorithm = 'aes-192-cbc';const password = 'Password used to generate key';// First, we'll generate the key. The key length is dependent on the algorithm. // In this case for aes192, it is 24 bytes (192 bits).scrypt(password, 'salt', 24, (err, key) => {if (err) throw err;// Then, we'll generate a random initialization vector randomFill(new Uint8Array(16), (err, iv) => {if (err) throw err;const cipher = createCipheriv(algorithm, key, iv);const input = createReadStream('test.js');const output = createWriteStream('test.enc'); pipeline(input, cipher, output, (err) => {if (err) throw err; }); }); });</mark> [⤴️](https://omnivore.app/me/crypto-node-js-v-22-3-0-documentation-1906d8006f6#1223d4d3-da57-4015-8638-faea7596b7bc) 

> <mark class="omni omni-yellow">Instances of the `Decipher` class are used to decrypt data. The class can be used in one of two ways:</mark> [⤴️](https://omnivore.app/me/crypto-node-js-v-22-3-0-documentation-1906d8006f6#7366cc33-83ec-482c-b556-fc89c53f03a8) 

> <mark class="omni omni-yellow">The `DiffieHellman` class is a utility for creating Diffie-Hellman key exchanges.</mark>
>
><mark class="omni omni-yellow"> Instances of the `DiffieHellman` class can be created using the[crypto.createDiffieHellman()](#cryptocreatediffiehellmanprime-primeencoding-generator-generatorencoding) function.</mark>
>
><mark class="omni omni-yellow"> ```reasonml</mark>
><mark class="omni omni-yellow"> import assert from 'node:assert';</mark>
>
><mark class="omni omni-yellow"> const {</mark>
><mark class="omni omni-yellow">   createDiffieHellman,</mark>
><mark class="omni omni-yellow"> } = await import('node:crypto');</mark>
>
><mark class="omni omni-yellow"> // Generate Alice's keys...</mark>
><mark class="omni omni-yellow"> const alice = createDiffieHellman(2048);</mark>
><mark class="omni omni-yellow"> const aliceKey = alice.generateKeys();</mark>
>
><mark class="omni omni-yellow"> // Generate Bob's keys...</mark>
><mark class="omni omni-yellow"> const bob = createDiffieHellman(alice.getPrime(), alice.getGenerator());</mark>
><mark class="omni omni-yellow"> const bobKey = bob.generateKeys();</mark>
>
><mark class="omni omni-yellow"> // Exchange and generate the secret...</mark>
><mark class="omni omni-yellow"> const aliceSecret = alice.computeSecret(bobKey);</mark>
><mark class="omni omni-yellow"> const bobSecret = bob.computeSecret(aliceKey);</mark>
>
><mark class="omni omni-yellow"> // OK</mark>
><mark class="omni omni-yellow"> assert.strictEqual(aliceSecret.toString('hex'), bobSecret.toString('hex'));</mark>
><mark class="omni omni-yellow"> ```</mark> [⤴️](https://omnivore.app/me/crypto-node-js-v-22-3-0-documentation-1906d8006f6#eed8934f-3cc9-4e14-8895-91c2b997dc1c) 

> <mark class="omni omni-yellow">const { createHash, } = await import('node:crypto');const hash = createHash('sha256'); hash.on('readable', () \=> {// Only one element is going to be produced by the // hash stream. const data = hash.read();if (data) {console.log(data.toString('hex'));// Prints: // 6a2da20943931e9834fc12cfe5bb47bbd9ae43489a30726962b576f4e3993e50 } }); hash.write('some data to hash'); hash.end();</mark> [⤴️](https://omnivore.app/me/crypto-node-js-v-22-3-0-documentation-1906d8006f6#2f6a9d91-da5c-4904-9b22-4484ca641ebc) 

> <mark class="omni omni-yellow">const { createHmac, } = await import('node:crypto');const hmac = createHmac('sha256', 'a secret'); hmac.on('readable', () \=> {// Only one element is going to be produced by the // hash stream. const data = hmac.read();if (data) {console.log(data.toString('hex'));// Prints: // 7fd04df92f636fd450bc841c9418e5825c17f33ad9c87c518115a45971f7f77e } }); hmac.write('some data to hash'); hmac.end();</mark> [⤴️](https://omnivore.app/me/crypto-node-js-v-22-3-0-documentation-1906d8006f6#50d20dc6-288b-4ca9-9ed3-f8c2be7c85fb) 

> <mark class="omni omni-yellow">Node.js uses a `KeyObject` class to represent a symmetric or asymmetric key</mark> [⤴️](https://omnivore.app/me/crypto-node-js-v-22-3-0-documentation-1906d8006f6#58b0be1c-f967-4247-85f4-6b1d2d8594af) 

> <mark class="omni omni-yellow">Most applications should consider using the new `KeyObject` API instead of passing keys as strings or `Buffer`s due to improved security features.</mark> [⤴️](https://omnivore.app/me/crypto-node-js-v-22-3-0-documentation-1906d8006f6#a900b879-f71b-44ab-895b-ac7333b93203) 

> <mark class="omni omni-yellow">const { KeyObject } = await import('node:crypto');const { subtle } = globalThis.crypto;const key = await subtle.generateKey({name: 'HMAC',hash: 'SHA-256',length: 256, }, true, \['sign', 'verify'\]);const keyObject = KeyObject.from(key);console.log(keyObject.symmetricKeySize);// Prints: 32 (symmetric key size in bytes)</mark> [⤴️](https://omnivore.app/me/crypto-node-js-v-22-3-0-documentation-1906d8006f6#9353762f-0e5a-49cd-a7ac-fdf60fb085ec) 

> <mark class="omni omni-yellow">const { generateKeyPairSync, createSign, createVerify, } \= await import('node:crypto');const { privateKey, publicKey } \= generateKeyPairSync('ec', { namedCurve: 'sect239k1', });const sign = createSign('SHA256'); sign.write('some data to sign'); sign.end();const signature = sign.sign(privateKey, 'hex');const verify = createVerify('SHA256'); verify.write('some data to sign'); verify.end(); console.log(verify.verify(publicKey, signature, 'hex'));// Prints: true</mark> [⤴️](https://omnivore.app/me/crypto-node-js-v-22-3-0-documentation-1906d8006f6#9fbc039c-df9f-40b7-8cd6-ec6495bc77c0) 

> <mark class="omni omni-yellow">#### `crypto.randomBytes(size[, callback])`[#](#cryptorandombytessize-callback)</mark>
>
><mark class="omni omni-yellow"> * `size` [](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Data%5Fstructures#Number%5Ftype) The number of bytes to generate. The `size` must not be larger than `2**31 - 1`.</mark>
><mark class="omni omni-yellow"> * `callback` [](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global%5FObjects/Function)  </mark>
><mark class="omni omni-yellow">    * `err` [](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global%5FObjects/Error)  </mark>
><mark class="omni omni-yellow">    * `buf` [](https://nodejs.org/api/buffer.html#class-buffer)</mark>
><mark class="omni omni-yellow"> * Returns: [](https://nodejs.org/api/buffer.html#class-buffer) if the `callback` function is not provided.</mark>
>
><mark class="omni omni-yellow"> Generates cryptographically strong pseudorandom data. The `size` argument is a number indicating the number of bytes to generate.</mark> [⤴️](https://omnivore.app/me/crypto-node-js-v-22-3-0-documentation-1906d8006f6#efd5fe96-b657-4649-8a75-afef2b070c4a) 

