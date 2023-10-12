---
created: 2023.10.12_09:56:59
updated: 2023.10.12_10:06:20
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
- If iPhone is emulated on chrome there is inconsistency `navigator.vendor`

| MacOS Chrome | MacOS Firefox |
| ------------ | ------------- |
| Google Inc.  | Google Inc.   |
```
  log("navigator.vendor:", navigator.vendor);
  log("maxTouchPoints:", navigator.maxTouchPoints);
  log("VENDOR_WEBGL:", vendor);
  log("RENDERER_WEBGL:", renderer);
```

## Android emulator

## IPhone emulator

> [!INFO] See
> [[Projects]]