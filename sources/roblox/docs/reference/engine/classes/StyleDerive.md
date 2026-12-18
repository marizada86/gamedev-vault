---
title: "StyleDerive"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/StyleDerive.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/StyleDerive.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/StyleDerive
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 27bf6c9fbc4485ec8f0696cc8f7ebde9f56b6aa8ec09dee0daf107cb53952575
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# StyleDerive

When parented to a [`Class.StyleSheet`](StyleSheet.md), references another [`Class.StyleSheet`](StyleSheet.md)
from which the parent inherits [`StyleRules`](StyleRule.md) and token
definitions.

- **Kind:** class
- **Memory category:** Gui
- **Inherits:** Instance

## Description

When parented to a [`Class.StyleSheet`](StyleSheet.md), references another [`Class.StyleSheet`](StyleSheet.md)
from which the parent inherits [`StyleRules`](StyleRule.md) and token
definitions. Multiple `StyleDerive` instances can exist under a
[`Class.StyleSheet`](StyleSheet.md) and you can order them by
[`Priority`](StyleDerive.md).

## Properties

### StyleDerive.Priority

A number that determines how style properties inherited through this
`StyleDerive` apply relative to the same properties inherited through
other `StyleDerives`.

A number that determines how style properties inherited through this
`StyleDerive` apply relative to the same properties inherited through
other `StyleDerives`. Higher priority takes precedence over lower; for
example, if a `StyleDerive` with a priority of `10` points to a sheet
`StyleSheetA`, its [`StyleRules`](StyleRule.md) and tokens will take
precedence over the same [`StyleRules`](StyleRule.md) and tokens inherited
through lower-priority `StyleDerives`.

- **Type:** `int`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### StyleDerive.StyleSheet

The [`Class.StyleSheet`](StyleSheet.md) from which the parent [`Class.StyleSheet`](StyleSheet.md) inherits
[`StyleRules`](StyleRule.md) and token definitions.

The [`Class.StyleSheet`](StyleSheet.md) from which the parent [`Class.StyleSheet`](StyleSheet.md) inherits
[`StyleRules`](StyleRule.md) and token definitions.

- **Type:** `StyleSheet`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI
