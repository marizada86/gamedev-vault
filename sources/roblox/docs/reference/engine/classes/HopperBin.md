---
title: "HopperBin"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/HopperBin.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/HopperBin.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/HopperBin
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 556ccce1c08ffc7bee928b1bc74a3b2a9d7545461d2bc036a4fb23cab64bd2c1
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# HopperBin

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** BackpackItem
- **Tags:** Deprecated
- **Deprecated:** This deprecated class has been replaced by [`Class.Tool`](Tool.md). Please use Tool for
new work instead.

## Description

HopperBins are an outdated system for creating tools that can be used by a
player. In place of HopperBins, please use [`Class.Tool`](Tool.md) instead.

Historically, only HopperBins worked without a 'Handle' [`Class.Part`](Part.md), but this
is no longer the case thanks to the [`Class.Tool.RequiresHandle`](Tool.md) property of
Tools.

## Properties

### HopperBin.Active

- **Type:** `boolean`
- **Deprecated:** The [`Class.HopperBin`](HopperBin.md) object has been superseded by the [`Class.Tool`](Tool.md)
object which should be used for all new work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### HopperBin.BinType

- **Type:** `BinType`
- **Deprecated:** The [`Class.HopperBin`](HopperBin.md) object has been superseded by the [`Class.Tool`](Tool.md)
object which should be used for all new work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

## Events

### HopperBin.Deselected

- **Deprecated:** The [`Class.HopperBin`](HopperBin.md) object has been superseded by the [`Class.Tool`](Tool.md)
object which should be used for all new work.
- **security:** None
- **capabilities:** Input

### HopperBin.Selected

- **Deprecated:** The [`Class.HopperBin`](HopperBin.md) object has been superseded by the [`Class.Tool`](Tool.md)
object which should be used for all new work.
- **security:** None
- **capabilities:** Input

**Parameters**

- `mouse` (`Instance`)
