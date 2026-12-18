---
title: "MemoryStoreHashMapPages"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/MemoryStoreHashMapPages.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/MemoryStoreHashMapPages.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/MemoryStoreHashMapPages
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 84c5aac331245f6fbc6833961a6039c87e74f70d9423455eb7c6ab996786dc74
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# MemoryStoreHashMapPages

A special type of [`Class.Pages`](Pages.md) object whose pages contain key-value pairs
from a [`Class.MemoryStoreHashMap`](MemoryStoreHashMap.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Pages
- **Tags:** NotCreatable, NotReplicated
- **Code samples:** listing-data-hash-map-memory-store

## Description

A special type of [`Class.Pages`](Pages.md) object whose pages contain key-value pairs
from a [`Class.MemoryStoreHashMap`](MemoryStoreHashMap.md). [`Class.Pages:GetCurrentPage()`](Pages.md) can be used
to retrieve an array of tables, each containing a key and value; these reflect
the key-value pair data.
