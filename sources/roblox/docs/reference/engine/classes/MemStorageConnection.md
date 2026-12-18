---
title: "MemStorageConnection"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/MemStorageConnection.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/MemStorageConnection.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/MemStorageConnection
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 38a2ed7791e82577f3c468c6f86ad66f27e7996ee6b1620d29e092797b7a9816
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# MemStorageConnection

Represents a live binding created by `Bind()` on `Class.MemStorageService`
that runs a callback whenever a memory-storage key changes.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, NotReplicated

## Description

A `MemStorageConnection` is the object returned by the `Bind()` and
`BindAndFire()` methods of `Class.MemStorageService`. It wraps the underlying
subscription to a memory-storage key: while the connection is retained, the
callback supplied at bind time is invoked on each update to that key. The
connection is parented to the `Class.MemStorageService` that created it.
Calling [`Class.MemStorageConnection:Disconnect()`](MemStorageConnection.md), or allowing the object to
be destroyed, detaches it and stops any further callbacks.

## Methods

### MemStorageConnection:Disconnect

Ends the binding so its callback no longer runs when the associated
memory-storage key changes.

Detaches the connection from its parent `Class.MemStorageService` and
disconnects the underlying subscription, so the callback supplied when the
connection was created is no longer invoked when the key is updated. This
is also called automatically when the [`Class.MemStorageConnection`](MemStorageConnection.md) is
destroyed. Once disconnected, a connection cannot be re-established; bind
again to resume receiving updates.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `()`
