---
title: "TLS/SSL certificates"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: tutorials/networking/ssl_certificates.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/tutorials/networking/ssl_certificates.rst
vault_page_url: https://docs.godotengine.org/en/latest/tutorials/networking/ssl_certificates.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7030bb9825c01c2173af88f9ef677c48f8e337b7535a79a625102210356bafb2
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# TLS/SSL certificates

## Introduction

It is often desired to use TLS (Transport Layer Security) connections (also
known as SSL (Secure Sockets Layer) connections) for communications
to avoid "man in the middle" attacks. Godot has a connection wrapper,
[StreamPeerTLS](../../classes/class_streampeertls.md), which can take a regular connection
and add security around it. The [HTTPClient](../../classes/class_httpclient.md) and
[HTTPRequest](../../classes/class_httprequest.md) classes also support HTTPS using
this same wrapper.

Godot will try to use the TLS certificate bundle provided by the operating system,
but also includes the
[TLS certificate bundle from Mozilla](https://github.com/godotengine/godot/blob/master/thirdparty/certs/ca-certificates.crt)
as a fallback.

You can alternatively force your own certificate bundle in the Project Settings:

*[image not included: Setting the TLS certificate bundle override project setting]*

When set, this file *overrides* the operating system provided bundle by default.
This file should contain any number of public certificates in
[PEM format](https://en.wikipedia.org/wiki/Privacy-enhanced_Electronic_Mail).

There are two ways to obtain certificates:

## Obtain a certificate from a certificate authority

The main approach to getting a certificate is to use a certificate authority
(CA) such as [Let's Encrypt](https://letsencrypt.org/). This is a more
cumbersome process than a self-signed certificate, but it's more "official" and
ensures your identity is clearly represented. The resulting certificate is also
trusted by applications such as web browsers, unlike a self-signed certificate
which requires additional configuration on the client side before it's
considered trusted.

These certificates do not require any configuration on the client to work, since
Godot already bundles the Mozilla certificate bundle in the editor and exported
projects.

## Generate a self-signed certificate

For most use cases, it's recommended to go through certificate authority as the
process is free with certificate authorities such as Let's Encrypt. However, if
using a certificate authority is not an option, then you can generate a
self-signed certificate and tell the client to consider your self-signed
certificate as trusted.

To create a self-signed certificate, generate a private and public key pair and
add the public key (in PEM format) to the CRT file specified in the Project
Settings.

> **Warning**
> The private key should **only** go to your server. The client must not have
> access to it: otherwise, the security of the certificate will be
> compromised.

> **Warning**
> When specifying a self-signed certificate as TLS bundle in the project
> settings, normal domain name validation is enforced via the certificate
> CN (common name) and alternative names. See
> [TLSOptions](../../classes/class_tlsoptions.md) to customize domain name validation.

For development purposes Godot can generate self-signed certificates via
[Crypto.generate_self_signed_certificate](../../classes/class_crypto.md).

Alternatively, OpenSSL has some documentation about [generating keys](https://raw.githubusercontent.com/openssl/openssl/master/doc/HOWTO/keys.txt)
and [certificates](https://raw.githubusercontent.com/openssl/openssl/master/doc/HOWTO/certificates.txt).
