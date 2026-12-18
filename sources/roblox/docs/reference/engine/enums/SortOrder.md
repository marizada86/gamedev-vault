---
title: "SortOrder"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/SortOrder.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/SortOrder.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/SortOrder
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: fb23493b7c649b9ea2a14a0d566afe7211a61ca860110721a38d9925e9db3ed7
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SortOrder

Used by [`Class.UIGridStyleLayout.SortOrder`](../classes/UIGridStyleLayout.md) to order the elements in the
layout.

- **Kind:** enum

## Description

Used by [`Class.UIGridStyleLayout.SortOrder`](../classes/UIGridStyleLayout.md) to order the elements in the
layout.

*[image not included]*

## Items

### Name

Elements are ordered by their [`Class.Instance.Name`](../classes/Instance.md) in alphanumeric order.

- **Value:** 0

### Custom

Elements are ordered by the function passed to
[`Class.UIGridStyleLayout:SetCustomSortFunction()`](../classes/UIGridStyleLayout.md).

- **Value:** 1
- **Tags:** Deprecated

### LayoutOrder

Elements are ordered by [`Class.GuiObject.LayoutOrder`](../classes/GuiObject.md) in ascending order;
for example `0` will be placed before `1`.

- **Value:** 2
