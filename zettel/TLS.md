---
created: 2023.07.24_01:01:28
updated: 2023.07.25_06:37:15
---

#note

# TLS

- **T**ransport  **L**ayer  **S**ecurity

[[HTTP]] over [[TLS]] also known as [[HTTPS]]

## TLS handshake

```mermaid
sequenceDiagram 
participant CertifcateAuthority
Actor Client 
participant Server

Client -->> Server: Hello
Server -->> Client: Hello
Client ->> CertifcateAuthority: Check certificate
CertifcateAuthority ->> Client: Approved certificate

Client -->> Server: Pre master secret

Server ->> Server: generate session keys
Client ->> Client: generate session keys

activate Server
activate Client

Server ->> Client: is ready
Client ->> Server: is ready

Loop secure
    Client ->> Server: Encrypted request
    Server ->> Client: Encrypted response
end
```

- **Client hello**:
    - *supported TLS version*
    - *supported ciphers*
    - *client random*: random string of bytes
- **Server hello**:
    - *selected cipher*
    - *[[SSL]] certificate*
    - *server random*: signed random string of bytes
- **Pre master secret**:
    - random string of bytes encrypted by [[SSL]] public key
- **Session keys**:
    Created on a client and a server as *client random* + *master random* + *premaster secret*
- **is ready**:
    "finished" message encrypted with a session key

> [!INFO] See
> [[SSL]]
> [[Diffie-Hellman]]
> [[Programming]]