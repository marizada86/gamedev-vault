---
title: "DataStoreVersionPages"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/DataStoreVersionPages.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/DataStoreVersionPages.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/DataStoreVersionPages
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 829ad4e330e91f96b3ff9c876a48e7b36643e0d23644f074b6b8682afe2cbec4
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DataStoreVersionPages

A special type of [`Class.Pages`](Pages.md) object whose pages contain
[`Class.DataStoreObjectVersionInfo`](DataStoreObjectVersionInfo.md) instances.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Pages
- **Tags:** NotCreatable, NotReplicated

## Description

A special type of [`Class.Pages`](Pages.md) object whose pages contain
[`Class.DataStoreObjectVersionInfo`](DataStoreObjectVersionInfo.md) instances from a [`Class.GlobalDataStore`](GlobalDataStore.md).
[`Class.Pages:GetCurrentPage()`](Pages.md) can be used to retrieve an array of the
[`Class.DataStoreObjectVersionInfo`](DataStoreObjectVersionInfo.md) instances.

See also:

- [Data Stores](../../../cloud-services/data-stores/index.md), an in-depth
  guide on data structure, management, error handling, etc.
