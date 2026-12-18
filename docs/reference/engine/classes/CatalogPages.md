---
title: "CatalogPages"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/CatalogPages.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/CatalogPages.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/CatalogPages
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c08b679e7bd9c3cb0565b4d4aa2fbf7f75cd7a99bb08dd25c5c3119f38d7d952
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CatalogPages

A special version of [`Class.Pages`](Pages.md) that stores the results of an Avatar Editor
catalog search.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Pages
- **Tags:** NotCreatable, NotReplicated

## Description

[`Class.CatalogPages`](CatalogPages.md) is a special version of [`Class.Pages`](Pages.md) returned by
[`Class.AvatarEditorService:SearchCatalogAsync()`](AvatarEditorService.md) and
[`Class.AvatarEditorService:GetBundlesByAssetIdAsync()`](AvatarEditorService.md). Each page is a list of
tables describing the catalog items that matched the query, such as each
item's ID, name, type, and price.

Iterate with the members inherited from [`Class.Pages`](Pages.md):
[`Class.Pages:GetCurrentPage()`](Pages.md), [`Class.Pages:AdvanceToNextPageAsync()`](Pages.md), and
[`Class.Pages.IsFinished`](Pages.md).
