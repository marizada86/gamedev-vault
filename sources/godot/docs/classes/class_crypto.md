---
title: "Crypto"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_crypto.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_crypto.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_crypto.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8d380c26d96f45356302cc0ff7f339af07c5900cea2b1ccc6e8bc6af0362826d
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Crypto

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Provides access to advanced cryptographic functionalities.

## Description

The Crypto class provides access to advanced cryptographic functionalities.

Currently, this includes asymmetric key encryption/decryption, signing/verification, and generating cryptographically secure random bytes, RSA keys, HMAC digests, and self-signed [X509Certificate](class_x509certificate.md)s.

```gdscript
var crypto = Crypto.new()

# Generate new RSA key.
var key = crypto.generate_rsa(4096)

# Generate new self-signed certificate with the given key.
var cert = crypto.generate_self_signed_certificate(key, "CN=mydomain.com,O=My Game Company,C=IT")

# Save key and certificate in the user folder.
key.save("user://generated.key")
cert.save("user://generated.crt")

# Encryption
var data = "Some data"
var encrypted = crypto.encrypt(key, data.to_utf8_buffer())

# Decryption
var decrypted = crypto.decrypt(key, encrypted)

# Signing
var signature = crypto.sign(HashingContext.HASH_SHA256, data.sha256_buffer(), key)

# Verifying
var verified = crypto.verify(HashingContext.HASH_SHA256, data.sha256_buffer(), signature, key)

# Checks
assert(verified)
assert(data.to_utf8_buffer() == decrypted)
```

```csharp
using Godot;
using System.Diagnostics;

Crypto crypto = new Crypto();

// Generate new RSA key.
CryptoKey key = crypto.GenerateRsa(4096);

// Generate new self-signed certificate with the given key.
X509Certificate cert = crypto.GenerateSelfSignedCertificate(key, "CN=mydomain.com,O=My Game Company,C=IT");

// Save key and certificate in the user folder.
key.Save("user://generated.key");
cert.Save("user://generated.crt");

// Encryption
string data = "Some data";
byte[] encrypted = crypto.Encrypt(key, data.ToUtf8Buffer());

// Decryption
byte[] decrypted = crypto.Decrypt(key, encrypted);

// Signing
byte[] signature = crypto.Sign(HashingContext.HashType.Sha256, Data.Sha256Buffer(), key);

// Verifying
bool verified = crypto.Verify(HashingContext.HashType.Sha256, Data.Sha256Buffer(), signature, key);

// Checks
Debug.Assert(verified);
Debug.Assert(data.ToUtf8Buffer() == decrypted);
```

## Methods

| [bool](class_bool.md) | [constant_time_compare](class_crypto.md)(trusted\: [PackedByteArray](class_packedbytearray.md), received\: [PackedByteArray](class_packedbytearray.md)) |
| --- | --- |
| [PackedByteArray](class_packedbytearray.md) | [decrypt](class_crypto.md)(key\: [CryptoKey](class_cryptokey.md), ciphertext\: [PackedByteArray](class_packedbytearray.md)) |
| [PackedByteArray](class_packedbytearray.md) | [encrypt](class_crypto.md)(key\: [CryptoKey](class_cryptokey.md), plaintext\: [PackedByteArray](class_packedbytearray.md)) |
| [PackedByteArray](class_packedbytearray.md) | [generate_random_bytes](class_crypto.md)(size\: [int](class_int.md)) |
| [CryptoKey](class_cryptokey.md) | [generate_rsa](class_crypto.md)(size\: [int](class_int.md)) |
| [X509Certificate](class_x509certificate.md) | [generate_self_signed_certificate](class_crypto.md)(key\: [CryptoKey](class_cryptokey.md), issuer_name\: [String](class_string.md) = "CN=myserver,O=myorganisation,C=IT", not_before\: [String](class_string.md) = "20140101000000", not_after\: [String](class_string.md) = "20340101000000") |
| [PackedByteArray](class_packedbytearray.md) | [hmac_digest](class_crypto.md)(hash_type\: [HashType](class_hashingcontext.md), key\: [PackedByteArray](class_packedbytearray.md), msg\: [PackedByteArray](class_packedbytearray.md)) |
| [PackedByteArray](class_packedbytearray.md) | [sign](class_crypto.md)(hash_type\: [HashType](class_hashingcontext.md), hash\: [PackedByteArray](class_packedbytearray.md), key\: [CryptoKey](class_cryptokey.md)) |
| [bool](class_bool.md) | [verify](class_crypto.md)(hash_type\: [HashType](class_hashingcontext.md), hash\: [PackedByteArray](class_packedbytearray.md), signature\: [PackedByteArray](class_packedbytearray.md), key\: [CryptoKey](class_cryptokey.md)) |

----

## Method Descriptions

[bool](class_bool.md) **constant_time_compare**(trusted\: [PackedByteArray](class_packedbytearray.md), received\: [PackedByteArray](class_packedbytearray.md)) [🔗](class_crypto.md)

Compares two [PackedByteArray](class_packedbytearray.md)s for equality without leaking timing information in order to prevent timing attacks.

See [this blog post](https://paragonie.com/blog/2015/11/preventing-timing-attacks-on-string-comparison-with-double-hmac-strategy) for more information.

----

[PackedByteArray](class_packedbytearray.md) **decrypt**(key\: [CryptoKey](class_cryptokey.md), ciphertext\: [PackedByteArray](class_packedbytearray.md)) [🔗](class_crypto.md)

Decrypt the given `ciphertext` with the provided private `key`.

**Note:** The maximum size of accepted ciphertext is limited by the key size.

----

[PackedByteArray](class_packedbytearray.md) **encrypt**(key\: [CryptoKey](class_cryptokey.md), plaintext\: [PackedByteArray](class_packedbytearray.md)) [🔗](class_crypto.md)

Encrypt the given `plaintext` with the provided public `key`.

**Note:** The maximum size of accepted plaintext is limited by the key size.

----

[PackedByteArray](class_packedbytearray.md) **generate_random_bytes**(size\: [int](class_int.md)) [🔗](class_crypto.md)

Generates a [PackedByteArray](class_packedbytearray.md) of cryptographically secure random bytes with given `size`.

----

[CryptoKey](class_cryptokey.md) **generate_rsa**(size\: [int](class_int.md)) [🔗](class_crypto.md)

Generates an RSA [CryptoKey](class_cryptokey.md) that can be used for creating self-signed certificates and passed to [StreamPeerTLS.accept_stream()](class_streampeertls.md).

----

[X509Certificate](class_x509certificate.md) **generate_self_signed_certificate**(key\: [CryptoKey](class_cryptokey.md), issuer_name\: [String](class_string.md) = "CN=myserver,O=myorganisation,C=IT", not_before\: [String](class_string.md) = "20140101000000", not_after\: [String](class_string.md) = "20340101000000") [🔗](class_crypto.md)

Generates a self-signed [X509Certificate](class_x509certificate.md) from the given [CryptoKey](class_cryptokey.md) and `issuer_name`. The certificate validity will be defined by `not_before` and `not_after` (first valid date and last valid date). The `issuer_name` must contain at least "CN=" (common name, i.e. the domain name), "O=" (organization, i.e. your company name), "C=" (country, i.e. 2 lettered ISO-3166 code of the country the organization is based in).

A small example to generate an RSA key and an X509 self-signed certificate.

```gdscript
var crypto = Crypto.new()
# Generate 4096 bits RSA key.
var key = crypto.generate_rsa(4096)
# Generate self-signed certificate using the given key.
var cert = crypto.generate_self_signed_certificate(key, "CN=example.com,O=A Game Company,C=IT")
```

```csharp
var crypto = new Crypto();
// Generate 4096 bits RSA key.
CryptoKey key = crypto.GenerateRsa(4096);
// Generate self-signed certificate using the given key.
X509Certificate cert = crypto.GenerateSelfSignedCertificate(key, "CN=mydomain.com,O=My Game Company,C=IT");
```

----

[PackedByteArray](class_packedbytearray.md) **hmac_digest**(hash_type\: [HashType](class_hashingcontext.md), key\: [PackedByteArray](class_packedbytearray.md), msg\: [PackedByteArray](class_packedbytearray.md)) [🔗](class_crypto.md)

Generates an [HMAC](https://en.wikipedia.org/wiki/HMAC) digest of `msg` using `key`. The `hash_type` parameter is the hashing algorithm that is used for the inner and outer hashes.

Currently, only [HashingContext.HASH_SHA256](class_hashingcontext.md) and [HashingContext.HASH_SHA1](class_hashingcontext.md) are supported.

----

[PackedByteArray](class_packedbytearray.md) **sign**(hash_type\: [HashType](class_hashingcontext.md), hash\: [PackedByteArray](class_packedbytearray.md), key\: [CryptoKey](class_cryptokey.md)) [🔗](class_crypto.md)

Sign a given `hash` of type `hash_type` with the provided private `key`.

----

[bool](class_bool.md) **verify**(hash_type\: [HashType](class_hashingcontext.md), hash\: [PackedByteArray](class_packedbytearray.md), signature\: [PackedByteArray](class_packedbytearray.md), key\: [CryptoKey](class_cryptokey.md)) [🔗](class_crypto.md)

Verify that a given `signature` for `hash` of type `hash_type` against the provided public `key`.
