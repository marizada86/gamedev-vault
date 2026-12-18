---
title: "X509Certificate"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_x509certificate.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_x509certificate.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_x509certificate.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 310ca649b06333b34d49c7913420961d0a47d6f3762270d19d61f06bc6d7db62
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# X509Certificate

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

An X509 certificate (e.g. for TLS).

## Description

The X509Certificate class represents an X509 certificate. Certificates can be loaded and saved like any other [Resource](class_resource.md).

They can be used as the server certificate in [StreamPeerTLS.accept_stream()](class_streampeertls.md) (along with the proper [CryptoKey](class_cryptokey.md)), and to specify the only certificate that should be accepted when connecting to a TLS server via [StreamPeerTLS.connect_to_stream()](class_streampeertls.md).

## Tutorials

- [SSL certificates](../tutorials/networking/ssl_certificates.md)

## Methods

| [Error](class_@globalscope.md) | [load](class_x509certificate.md)(path\: [String](class_string.md)) |
| --- | --- |
| [Error](class_@globalscope.md) | [load_from_string](class_x509certificate.md)(string\: [String](class_string.md)) |
| [Error](class_@globalscope.md) | [save](class_x509certificate.md)(path\: [String](class_string.md)) |
| [String](class_string.md) | [save_to_string](class_x509certificate.md)() |

----

## Method Descriptions

[Error](class_@globalscope.md) **load**(path\: [String](class_string.md)) [🔗](class_x509certificate.md)

Loads a certificate from `path` ("*.crt" file).

----

[Error](class_@globalscope.md) **load_from_string**(string\: [String](class_string.md)) [🔗](class_x509certificate.md)

Loads a certificate from the given `string`.

----

[Error](class_@globalscope.md) **save**(path\: [String](class_string.md)) [🔗](class_x509certificate.md)

Saves a certificate to the given `path` (should be a "*.crt" file).

----

[String](class_string.md) **save_to_string**() [🔗](class_x509certificate.md)

Returns a string representation of the certificate, or an empty string if the certificate is invalid.
