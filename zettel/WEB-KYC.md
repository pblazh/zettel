---
created: 2023.10.12_09:56:59
updated: 2023.10.13_07:39:44
---

#note #project

# WEB-KYC

## Introduction

### Background

> Fraudsters might use a made in advance video to steal an identity and pass the KYC

### Problem Statement

The goal is to find a way to detect a fraudster and prevent them from modifying the web-application using any other way of communication.

## Detect a sandbox environment

### Dev tools

Run a separate worker with a breakpoint and listen for its heart beat. In case of hiccup send some message to back that this user trying to do something suspicious and use a fingerprinting to scrutinise them. (take into account a rapid window width shrink)

[See an example](https://david-fong.github.io/detect-devtools-via-debugger-heartstop/)

### Android emulator

- Android Studio
    - WEBGL vendors are different
- MEmu
- ARChon
- Bliss OS
- Bluestacks
- Gameloop
- Genymotion
- LDPlayer
- Phoenix OS

### iPhone emulator

- x-code emulator
    - it seems to be very accurate :(

## Detecting emulators inconsistency

Try to detect if device is being emulated by platform inconsistencies

[dev tools inconsistencies table](https://docs.google.com/spreadsheets/d/1oAOTSs84-Xsb5V74OGMOhpiAiOXsIdt9EAZQZu0P3AY/edit#gid=0)

## Content Security Policy

Prevent injecting or modify code by applying **CSP**

## Other ideas

- Using gestures. Ask to touch the screen at the highlighted three points
- compare video and gyroscope movement
- analyse user behaviour (if them moved the head when got an instruction fit the frame)

## Fingerprinting services

- <https://www.ipqualityscore.com/device-fingerprinting>
- <https://deviceatlas.com/why-deviceatlas>
- <https://docs.seon.io/getting-started/device-fingerprinting>
    - failed to detect even the chrome dev tools

## Detect a virtual camera

```javascript
  navigator.mediaDevices
    .enumerateDevices()
    .then((devices) => {
      devices.forEach((device) => {
        console.log(
            device.kind, ': ', 
            `${device.label} id = ${device.deviceId}`
        );
      });
    })
    .catch((err) => {
      console.error(`${err.name}: ${err.message}`);
    });
```

- [how to change a name of OBS virtual camera](https://blinksandbuttons.net/how-to-change-obs-virtual-camera-name/)

### Certificate pinning

- [OWASP Certificate and Public Key Pinning](https://owasp.org/www-community/controls/Certificate_and_Public_Key_Pinning)
- [Four Ways to Bypass Android SSL Verification and Certificate Pinning](https://www.netspi.com/blog/technical/mobile-application-penetration-testing/four-ways-bypass-android-ssl-verification-certificate-pinning/)
- [Defeating Android Certificate Pinning with Frida](https://httptoolkit.com/blog/frida-certificate-pinning/)

> [!INFO] See
> [[Projects]]
