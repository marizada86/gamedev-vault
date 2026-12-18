---
title: "TLSOptions"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_tlsoptions.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_tlsoptions.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_tlsoptions.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 594a8843ac734c2487d285d98fbbe59365f0b522c99cbb0a269118666c97ef89
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# TLSOptions

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

TLS configuration for clients and servers.

## Description

TLSOptions abstracts the configuration options for the [StreamPeerTLS](class_streampeertls.md) and [PacketPeerDTLS](class_packetpeerdtls.md) classes.

Objects of this class cannot be instantiated directly, and one of the static methods [client()](class_tlsoptions.md), [client_unsafe()](class_tlsoptions.md), or [server()](class_tlsoptions.md) should be used instead.

```gdscript
# Create a TLS client configuration which uses our custom trusted CA chain.
var client_trusted_cas = load("res://my_trusted_cas.crt")
var client_tls_options = TLSOptions.client(client_trusted_cas)

# Create a TLS server configuration.
var server_certs = load("res://my_server_cas.crt")
var server_key = load("res://my_server_key.key")
var server_tls_options = TLSOptions.server(server_key, server_certs)
```

## Methods

| [TLSOptions](class_tlsoptions.md) | [client](class_tlsoptions.md)(trusted_chain\: [X509Certificate](class_x509certificate.md) = null, common_name_override\: [String](class_string.md) = "") \|static\| |
| --- | --- |
| [TLSOptions](class_tlsoptions.md) | [client_unsafe](class_tlsoptions.md)(trusted_chain\: [X509Certificate](class_x509certificate.md) = null) \|static\| |
| [String](class_string.md) | [get_common_name_override](class_tlsoptions.md)() \|const\| |
| [X509Certificate](class_x509certificate.md) | [get_own_certificate](class_tlsoptions.md)() \|const\| |
| [CryptoKey](class_cryptokey.md) | [get_private_key](class_tlsoptions.md)() \|const\| |
| [X509Certificate](class_x509certificate.md) | [get_trusted_ca_chain](class_tlsoptions.md)() \|const\| |
| [bool](class_bool.md) | [is_server](class_tlsoptions.md)() \|const\| |
| [bool](class_bool.md) | [is_unsafe_client](class_tlsoptions.md)() \|const\| |
| [TLSOptions](class_tlsoptions.md) | [server](class_tlsoptions.md)(key\: [CryptoKey](class_cryptokey.md), certificate\: [X509Certificate](class_x509certificate.md)) \|static\| |

----

## Method Descriptions

[TLSOptions](class_tlsoptions.md) **client**(trusted_chain\: [X509Certificate](class_x509certificate.md) = null, common_name_override\: [String](class_string.md) = "") |static| [🔗](class_tlsoptions.md)

Creates a TLS client configuration which validates certificates and their common names (fully qualified domain names).

You can specify a custom `trusted_chain` of certification authorities (the default CA list will be used if `null`), and optionally provide a `common_name_override` if you expect the certificate to have a common name other than the server FQDN.

**Note:** On the Web platform, TLS verification is always enforced against the CA list of the web browser. This is considered a security feature.

----

[TLSOptions](class_tlsoptions.md) **client_unsafe**(trusted_chain\: [X509Certificate](class_x509certificate.md) = null) |static| [🔗](class_tlsoptions.md)

Creates an **unsafe** TLS client configuration where certificate validation is optional. You can optionally provide a valid `trusted_chain`, but the common name of the certificates will never be checked. Using this configuration for purposes other than testing **is not recommended**.

**Note:** On the Web platform, TLS verification is always enforced against the CA list of the web browser. This is considered a security feature.

----

[String](class_string.md) **get_common_name_override**() |const| [🔗](class_tlsoptions.md)

Returns the common name (domain name) override specified when creating with [client()](class_tlsoptions.md).

----

[X509Certificate](class_x509certificate.md) **get_own_certificate**() |const| [🔗](class_tlsoptions.md)

Returns the [X509Certificate](class_x509certificate.md) specified when creating with [server()](class_tlsoptions.md).

----

[CryptoKey](class_cryptokey.md) **get_private_key**() |const| [🔗](class_tlsoptions.md)

Returns the [CryptoKey](class_cryptokey.md) specified when creating with [server()](class_tlsoptions.md).

----

[X509Certificate](class_x509certificate.md) **get_trusted_ca_chain**() |const| [🔗](class_tlsoptions.md)

Returns the CA [X509Certificate](class_x509certificate.md) chain specified when creating with [client()](class_tlsoptions.md) or [client_unsafe()](class_tlsoptions.md).

----

[bool](class_bool.md) **is_server**() |const| [🔗](class_tlsoptions.md)

Returns `true` if created with [server()](class_tlsoptions.md), `false` otherwise.

----

[bool](class_bool.md) **is_unsafe_client**() |const| [🔗](class_tlsoptions.md)

Returns `true` if created with [client_unsafe()](class_tlsoptions.md), `false` otherwise.

----

[TLSOptions](class_tlsoptions.md) **server**(key\: [CryptoKey](class_cryptokey.md), certificate\: [X509Certificate](class_x509certificate.md)) |static| [🔗](class_tlsoptions.md)

Creates a TLS server configuration using the provided `key` and `certificate`.

**Note:** The `certificate` should include the full certificate chain up to the signing CA (certificates file can be concatenated using a general purpose text editor).
