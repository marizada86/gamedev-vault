---
title: "StyleLink"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/StyleLink.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/StyleLink.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/StyleLink
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6c36b0ad97a9c94b69e4d8ce7ae3d9ac3bac7ae9c9a2416a6b27e4564a04597e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# StyleLink

Links a [`Class.StyleSheet`](StyleSheet.md) to the instance tree whose root is the parent of
the `StyleLink`.

- **Kind:** class
- **Memory category:** Gui
- **Inherits:** Instance

## Description

Links a [`Class.StyleSheet`](StyleSheet.md) to the instance tree whose root is the parent of
the `StyleLink`. For example, placing a `StyleLink` under a [`Class.ScreenGui`](ScreenGui.md)
applies the referenced [`Class.StyleSheet`](StyleSheet.md) to both the [`Class.ScreenGui`](ScreenGui.md) and
all of the [`GuiObjects`](GuiObject.md) within it. Only one [`Class.StyleSheet`](StyleSheet.md)
can apply to a given tree.

*[image not included]*

## Properties

### StyleLink.StyleSheet

The [`Class.StyleSheet`](StyleSheet.md) to link to the parent such that the parent's
descendants are styled accordingly.

The [`Class.StyleSheet`](StyleSheet.md) to link to the parent such that the parent's
descendants are styled accordingly.

- **Type:** `StyleSheet`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI
