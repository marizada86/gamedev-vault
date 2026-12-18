---
title: "CacheableContentProvider"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/CacheableContentProvider.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/CacheableContentProvider.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/CacheableContentProvider
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 18f1283586a47e73af7b81bb9ea3a9f74db527cf1f91b0b6c8bfceaefd91ec2e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CacheableContentProvider

A variant of the [`Class.ContentProvider`](ContentProvider.md) that caches assets that have already
been received. This service is not used directly, but it is used by the
services that inherit from it.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated
- **Descendants:** HSRDataContentProvider, MeshContentProvider, SlimContentProvider, SolidModelContentProvider

## Description

A variant of the [`Class.ContentProvider`](ContentProvider.md) that caches assets that have already
been received. This service is not used directly, but it is used by the
services that inherit from it.
