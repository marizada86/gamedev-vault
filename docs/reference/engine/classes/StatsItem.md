---
title: "StatsItem"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/StatsItem.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/StatsItem.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/StatsItem
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e6956008abdae3f6b2312603a228a3138711cc4a10767e2a7f2a21b2ee42e625
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# StatsItem

A single performance metric.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable
- **Descendants:** RunningAverageItemDouble, RunningAverageItemInt, RunningAverageTimeIntervalItem, TotalCountTimeIntervalItem

## Description

A StatsItem is an internal measurement item that is created by the engine to
benchmark many of the backend components of Roblox. It cannot be created using
[`Datatype.Instance.new()`](../datatypes/Instance.md), but its value can be read by plugins. They can be
found stored inside of the [`Class.Stats`](Stats.md) service.

## Methods

### StatsItem:GetValue

Returns the StatsItem's value.

Returns the StatsItem's value.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `double` — The numeric value of the stats item.

### StatsItem:GetValueString

Returns the StatsItem's value as a formatted string.

Returns the StatsItem's value as a formatted string.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `string` — The value of the stats item formatted as a string.
