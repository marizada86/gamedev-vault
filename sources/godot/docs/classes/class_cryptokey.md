---
title: "CryptoKey"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_cryptokey.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_cryptokey.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_cryptokey.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b7576ef6a150fa378e2ff86bb68ec2f5e83084983f5b4d0a778ca75342a6d76e
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CryptoKey

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A cryptographic key (RSA or elliptic-curve).

## Description

The CryptoKey class represents a cryptographic key. Keys can be loaded and saved like any other [Resource](class_resource.md).

They can be used to generate a self-signed [X509Certificate](class_x509certificate.md) via [Crypto.generate_self_signed_certificate()](class_crypto.md) and as private key in [StreamPeerTLS.accept_stream()](class_streampeertls.md) along with the appropriate certificate.

## Tutorials

- [SSL certificates](../tutorials/networking/ssl_certificates.md)

## Methods

| [bool](class_bool.md) | [is_public_only](class_cryptokey.md)() \|const\| |
| --- | --- |
| [Error](class_@globalscope.md) | [load](class_cryptokey.md)(path\: [String](class_string.md), public_only\: [bool](class_bool.md) = false) |
| [Error](class_@globalscope.md) | [load_from_string](class_cryptokey.md)(string_key\: [String](class_string.md), public_only\: [bool](class_bool.md) = false) |
| [Error](class_@globalscope.md) | [save](class_cryptokey.md)(path\: [String](class_string.md), public_only\: [bool](class_bool.md) = false) |
| [String](class_string.md) | [save_to_string](class_cryptokey.md)(public_only\: [bool](class_bool.md) = false) |

----

## Method Descriptions

[bool](class_bool.md) **is_public_only**() |const| [🔗](class_cryptokey.md)

Returns `true` if this CryptoKey only has the public part, and not the private one.

----

[Error](class_@globalscope.md) **load**(path\: [String](class_string.md), public_only\: [bool](class_bool.md) = false) [🔗](class_cryptokey.md)

Loads a key from `path`. If `public_only` is `true`, only the public key will be loaded.

**Note:** `path` should be a "*.pub" file if `public_only` is `true`, a "*.key" file otherwise.

----

[Error](class_@globalscope.md) **load_from_string**(string_key\: [String](class_string.md), public_only\: [bool](class_bool.md) = false) [🔗](class_cryptokey.md)

Loads a key from the given `string_key`. If `public_only` is `true`, only the public key will be loaded.

----

[Error](class_@globalscope.md) **save**(path\: [String](class_string.md), public_only\: [bool](class_bool.md) = false) [🔗](class_cryptokey.md)

Saves a key to the given `path`. If `public_only` is `true`, only the public key will be saved.

**Note:** `path` should be a "*.pub" file if `public_only` is `true`, a "*.key" file otherwise.

----

[String](class_string.md) **save_to_string**(public_only\: [bool](class_bool.md) = false) [🔗](class_cryptokey.md)

Returns a string containing the key in PEM format. If `public_only` is `true`, only the public key will be included.
