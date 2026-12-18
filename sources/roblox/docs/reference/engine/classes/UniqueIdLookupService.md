---
title: "UniqueIdLookupService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/UniqueIdLookupService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/UniqueIdLookupService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/UniqueIdLookupService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 30e7f04ff1955807470235e622d1cbcd4b457b0353a1bdab9c63378048b9e4bd
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# UniqueIdLookupService

Team Create service that maps [`UniqueId`](Instance.md) to and from
RFC-4122 strings; not for experience scripts.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service

## Description

Not intended for experience scripts. Used by Team Create and Studio
collaboration to map between an [`Class.Instance`](Instance.md)'s
[`UniqueId`](Instance.md) (a 128-bit identifier) and its canonical
RFC-4122 string form, and to resolve the live instance from that string.

## Methods

### UniqueIdLookupService:GetOrCreateUniqueIdRemoteCommand

Returns the RFC-4122 string form of the instance's
[`UniqueId`](Instance.md), creating one if the instance does not
already have it.

Returns the RFC-4122 string representation of the given [`Class.Instance`](Instance.md)'s
[`UniqueId`](Instance.md). If the instance does not yet have one,
a [`UniqueId`](Instance.md) is generated for it (and for any
descendants that lack one) before the string is returned.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Unknown

**Parameters**

- `instance` (`Instance`) — The instance whose [`UniqueId`](Instance.md) to read or create.

**Returns**

- `string` — The instance's [`UniqueId`](Instance.md) as an RFC-4122 string.
