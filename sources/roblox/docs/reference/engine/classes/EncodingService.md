---
title: "EncodingService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/EncodingService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/EncodingService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/EncodingService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: bbb05059a7a441cdd255b4e3f7cb0f25978c2b5f9297f1208662446110ff5ae3
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# EncodingService

Service providing common encoding, hashing, and compression methods.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated

## Description

Service providing common encoding, hashing, and compression methods.

## Methods

### EncodingService:Base64Decode

Decodes a Base64-encoded buffer into a new buffer containing the original
binary data.

Method takes a [`Library.buffer`](../libraries/buffer.md) with data encoded in Base64 format and
decodes it into a new [`Library.buffer`](../libraries/buffer.md).

If the input is not valid Base64 data, this method throws an error.

Base64 data is most often used for binary data encoding, so these
functions are designed to work on [`Library.buffer`](../libraries/buffer.md) values.

If the data is stored in a string, [`Library.buffer.fromstring`](../libraries/buffer.md) can be used
to quickly convert it into a buffer.

- **security:** None
- **thread_safety:** Safe

**Parameters**

- `input` (`buffer`) — [`Library.buffer`](../libraries/buffer.md) containing Base64 data to decode

**Returns**

- `buffer` — [`Library.buffer`](../libraries/buffer.md) with the decoded result

### EncodingService:Base64Encode

Encodes binary data from a buffer into Base64 format, returning the result
as a new buffer.

Method takes a [`Library.buffer`](../libraries/buffer.md) with binary data and encodes it using
Base64.

Encoded result is returned as a new [`Library.buffer`](../libraries/buffer.md).

- **security:** None
- **thread_safety:** Safe

**Parameters**

- `input` (`buffer`) — [`Library.buffer`](../libraries/buffer.md) containing binary data to encode

**Returns**

- `buffer` — [`Library.buffer`](../libraries/buffer.md) with the encoded result

### EncodingService:CompressBuffer

Compresses binary buffer data using the specified algorithm and
compression level.

Compresses the binary data stored in a [`Library.buffer`](../libraries/buffer.md) using the
specified compression algorithm and compression level. The higher the
compression level, the longer it takes to compress, but the resulting
compression ratio might increase.

For [`Enum.CompressionAlgorithm.Zstd`](../enums/CompressionAlgorithm.md), the allowed compression values are
from -7 to 22 inclusive.

- **security:** None
- **thread_safety:** Safe

**Parameters**

- `input` (`buffer`) — [`Library.buffer`](../libraries/buffer.md) with binary data to compress
- `algorithm` (`CompressionAlgorithm`) — [`Enum.CompressionAlgorithm`](../enums/CompressionAlgorithm.md) to use for compression
- `compressionLevel` (`int`, default `1`) — optional integer compression level to use

**Returns**

- `buffer` — [`Library.buffer`](../libraries/buffer.md) with compressed binary data

### EncodingService:ComputeBufferHash

Computes a cryptographic hash of a buffer's binary data using the
specified algorithm.

Uses a
[cryptographic hash function](https://en.wikipedia.org/wiki/Cryptographic_hash_function)
to compute a hash of the input [`Library.buffer`](../libraries/buffer.md). Returns a new
[`Library.buffer`](../libraries/buffer.md) with the binary data.

See descriptions of [`Enum.HashAlgorithm`](../enums/HashAlgorithm.md) to learn of the supported digest
size for each hash.

###### Do not use this for passwords

None of these hashes are password hashing algorithms. They were designed
to be fast to execute, whereas password hashing should never be fast. You
shouldn't use this function for computing password hashes that will be
stored, or for deriving keys from passwords.

- **security:** None
- **thread_safety:** Safe

**Parameters**

- `input` (`buffer`) — [`Library.buffer`](../libraries/buffer.md) with binary data to compute hash for
- `algorithm` (`HashAlgorithm`) — [`Enum.HashAlgorithm`](../enums/HashAlgorithm.md) cryptographic hash function

**Returns**

- `buffer` — [`Library.buffer`](../libraries/buffer.md) with the binary data of the hash

### EncodingService:ComputeStringHash

Computes a cryptographic hash of a string using the specified algorithm.

Uses a
[cryptographic hash function](https://en.wikipedia.org/wiki/Cryptographic_hash_function)
to compute a hash of the input string. Returns a new string with the
binary data.

See descriptions of [`Enum.HashAlgorithm`](../enums/HashAlgorithm.md) to learn of the supported digest
size for each hash.

###### Do not use this for passwords

None of these hashes are password hashing algorithms. They were designed
to be fast to execute, whereas password hashing should never be fast. You
shouldn't use this function for computing password hashes that will be
stored, or for deriving keys from passwords.

- **security:** None
- **thread_safety:** Safe

**Parameters**

- `input` (`string`) — string to compute the hash for
- `algorithm` (`HashAlgorithm`) — [`Enum.HashAlgorithm`](../enums/HashAlgorithm.md) cryptographic hash function

**Returns**

- `string` — String with the binary data of the hash

### EncodingService:DecompressBuffer

Decompresses binary buffer data that was compressed with the specified
algorithm.

Decompresses the binary data stored in a [`Library.buffer`](../libraries/buffer.md) using the
specified compression algorithm.

Decompression might throw an error if the compressed data doesn't contain
expected decompressed size, if it is larger than 1GB or if it is invalid.

It is recommended to use [`Class.EncodingService.GetDecompressedBufferSize`](EncodingService.md)
to find out the decompressed data size before attempting to decompress.
This is very important if the input buffer contents are outside of your
control (for example, from a client [`Class.RemoteEvent`](RemoteEvent.md))

- **security:** None
- **thread_safety:** Safe

**Parameters**

- `input` (`buffer`) — [`Library.buffer`](../libraries/buffer.md) with compressed binary data
- `algorithm` (`CompressionAlgorithm`) — [`Enum.CompressionAlgorithm`](../enums/CompressionAlgorithm.md) to use for decompression

**Returns**

- `buffer` — [`Library.buffer`](../libraries/buffer.md) with the decompressed binary data

### EncodingService:GetDecompressedBufferSize

Returns the expected decompressed size of a compressed buffer, or nil if
the size is unknown or invalid.

Reports the size of the decompressed data stored in a compressed
[`Library.buffer`](../libraries/buffer.md). If the compressed data doesn't have a size or the size
is corrupted or invalid (larger than 1GB), function returns `nil`. When a
`nil` is returned, attempting to use
[`Class.EncodingService.DecompressBuffer`](EncodingService.md) on this [`Library.buffer`](../libraries/buffer.md) will
throw an error.

- **security:** None
- **thread_safety:** Safe

**Parameters**

- `input` (`buffer`) — [`Library.buffer`](../libraries/buffer.md) with compressed binary data
- `algorithm` (`CompressionAlgorithm`) — [`Enum.CompressionAlgorithm`](../enums/CompressionAlgorithm.md) used to compress it

**Returns**

- `int?` — Integer size of the decompressed data or 'nil'
