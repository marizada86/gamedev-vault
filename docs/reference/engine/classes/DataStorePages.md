---
title: "DataStorePages"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/DataStorePages.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/DataStorePages.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/DataStorePages
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f362222e12626f0099a63c7a8796b574fe85da772407371b18bbabc55d037970
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DataStorePages

A [`Class.Pages`](Pages.md) object that allows iteration through [`Class.OrderedDataStore`](OrderedDataStore.md)
key/value pairs.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Pages
- **Tags:** NotCreatable, NotReplicated
- **Code samples:** OrderedDataStore-Basics

## Description

A special type of [`Class.Pages`](Pages.md) object whose pages contain key/value pairs
from an [`Class.OrderedDataStore`](OrderedDataStore.md). For this object,
[`GetCurrentPage()`](Pages.md) returns an array of tables,
each containing keys named **key** and **value**; these reflect the key/value
pair data.
