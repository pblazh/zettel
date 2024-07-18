---
created: 2024.07.10 09:00
updated: 2024.07.17 07:37
aliases:
  - QR
tags: [note, programming]
---

# QR code

A QR code is a type of matrix barcode that can be scanned using a smartphone camera to access information or websites. It uses [Reed–Solomon error correction](Reed–Solomon%20error%20correction) algorithm. Blocks of information are interleaved so physical damage do not destroy a block completely.

## Supports data encoding

- **Numeric** up to 7089 characters
- **Alphanumeric** up to 4296 characters
- **Byte** up to 2953 characters
- **Kanj** up to 1817 characters

## And levels of errors correcting

- Level L (Low):7% of data bytes can be restored.
- Level M (Medium):15% of data bytes can be restored.
- Level Q (Quartile):25% of data bytes can be restored.
- Level H (High):30% of data bytes can be restored.


> [!INFO] See
