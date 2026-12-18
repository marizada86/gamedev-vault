---
title: "HSRDataContentProvider"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/HSRDataContentProvider.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/HSRDataContentProvider.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/HSRDataContentProvider
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d82286b3e55080e71ef198b31950f230bc1c92f9e01ef903e999e0f2f1e1eec1
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# HSRDataContentProvider

An internal service that fetches, parses, and caches hidden surface removal
(HSR) data for layered clothing; cannot be used by developers.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** CacheableContentProvider
- **Tags:** NotCreatable, Service, NotReplicated

## Description

Internal-only; managed by the engine and cannot be used by developers.
Inherits from [`Class.CacheableContentProvider`](CacheableContentProvider.md) and fetches, parses, and caches
hidden surface removal (HSR) data assets — which triangles of a layered
clothing item's mesh are occluded by overlapping garments so that geometry can
be culled when the avatar is rendered. When an HSR asset is requested, the
service downloads and decodes it into a [`Class.HiddenSurfaceRemovalAsset`](HiddenSurfaceRemovalAsset.md) and
stores it in a cache.
