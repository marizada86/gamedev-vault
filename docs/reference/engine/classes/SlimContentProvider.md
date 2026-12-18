---
title: "SlimContentProvider"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/SlimContentProvider.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/SlimContentProvider.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/SlimContentProvider
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5e1f1ed7051f8bc619ce473552c1699fd039bd8a3be25385415acc0648f15a56
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SlimContentProvider

A service that fetches and caches SLIM (Scalable Lightweight Interactive
Models) asset content representations for model rendering.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** CacheableContentProvider
- **Tags:** NotCreatable, Service

## Description

Not intended for use from experience scripts. [`Class.SlimContentProvider`](SlimContentProvider.md)
retrieves SLIM (Scalable Lightweight Interactive Models) asset content
representations, parses them into mesh and level-of-detail metadata for the
model rendering pipeline, and signals when an asset is ready, needs a retry,
or has failed.

As a variant of [`Class.CacheableContentProvider`](CacheableContentProvider.md), it caches parsed results
under a memory budget and evicts least-recently-used entries when the budget
is exceeded.
