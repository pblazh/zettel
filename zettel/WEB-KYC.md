---
created: 2023.10.12_09:56:59
updated: 2023.10.13_01:32:43
---

#note #project

# WEB-KYC

## Introduction

### Background

> Fraudsters use made in advance videos to steal an identity and pass the KYC

### Problem Statement

The goal is to find a way to detect a fraudster and prevent them from modifying the web-application using any other way of communication.

## Detect a sandbox environment

### Dev tools

Run a separate worker with a breakpoint and listen for its hear beat. In case of hiccup send some message to back that this user trying to do something suspicious and use a fingerprinting to scrutinise them.

[See an example](https://david-fong.github.io/detect-devtools-via-debugger-heartstop/)

### Android emulator

- MEmu
- Android Studio
- ARChon
- Bliss OS
- Bluestacks
- Gameloop
- Genymotion
- LDPlayer
- Phoenix OS

### iPhone emulator

- x-code emulator

## Detecting emulators inconsistency

Try to detect if device is being emulated by platform inconsistencies

[dev tools inconsistencies table](https://docs.google.com/spreadsheets/d/1oAOTSs84-Xsb5V74OGMOhpiAiOXsIdt9EAZQZu0P3AY/edit#gid=0)

## Content Security Policy

Prevent injecting or modify code by applying **CSP**

## Fingerprinting services

- <https://www.ipqualityscore.com/device-fingerprinting>
- <https://deviceatlas.com/why-deviceatlas>
- <https://docs.seon.io/getting-started/device-fingerprinting>
    - failed to detect even the chrome dev tools

> [!INFO] See
> [[Projects]]