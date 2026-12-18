---
title: "StyleBase"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/StyleBase.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/StyleBase.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/StyleBase
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 71e27319116cacd57845697e96493e41d040f546d6368b1856c41c13f4746b7a
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# StyleBase

The base class for [`Class.StyleSheet`](StyleSheet.md) and [`Class.StyleRule`](StyleRule.md).

- **Kind:** class
- **Memory category:** Gui
- **Inherits:** Instance
- **Tags:** NotCreatable
- **Descendants:** StyleRule, StyleSheet

## Description

The base class for [`Class.StyleSheet`](StyleSheet.md) and [`Class.StyleRule`](StyleRule.md). Holds a list of
child [`StyleRules`](StyleRule.md), as well as token definitions which are
stored as [attributes](../../../studio/properties.md#instance-attributes).

## Methods

### StyleBase:GetStyleRules

Returns an array of associated [`StyleRules`](StyleRule.md).

Returns an array of associated [`StyleRules`](StyleRule.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Returns**

- `List<StyleRule>` — Array of [`StyleRules`](StyleRule.md).

### StyleBase:InsertStyleRule

Inserts a new [`Class.StyleRule`](StyleRule.md) into the array of rules.

Inserts a new [`Class.StyleRule`](StyleRule.md) into the array of rules so that its
[`Priority`](StyleRule.md) is greater than all previous
[`StyleRules`](StyleRule.md). If `priority` is specified, sets the new
rule's [`Priority`](StyleRule.md) to the specified value.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `rule` (`StyleRule`) — The [`Class.StyleRule`](StyleRule.md) to insert.
- `priority` (`int?`) — The number to set the rule's [`Priority`](StyleRule.md) to.

**Returns**

- `()`

### StyleBase:SetStyleRules

Similar to [`InsertStyleRule()`](StyleBase.md) but lets
you declare and set multiple [`StyleRules`](StyleRule.md) at once.

Similar to [`InsertStyleRule()`](StyleBase.md) but lets
you declare and set multiple [`StyleRules`](StyleRule.md) at once.

- **Code samples:** StyleBase-SetStyleRules
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `rules` (`Instances`) — Array of [`StyleRules`](StyleRule.md) to set.

**Returns**

- `()`

## Events

### StyleBase.StyleRulesChanged

Fires when one or more [`StyleRules`](StyleRule.md) is explicitly changed
on the connected [`Class.StyleSheet`](StyleSheet.md) or [`Class.StyleRule`](StyleRule.md).

Fires when one or more [`StyleRules`](StyleRule.md) is explicitly changed
on the connected [`Class.StyleSheet`](StyleSheet.md) or [`Class.StyleRule`](StyleRule.md), for example when
[`InsertStyleRule()`](StyleBase.md) is called.

- **security:** None
- **capabilities:** UI
