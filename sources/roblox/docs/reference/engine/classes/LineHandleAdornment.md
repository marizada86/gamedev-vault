---
title: "LineHandleAdornment"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/LineHandleAdornment.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/LineHandleAdornment.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/LineHandleAdornment
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 37b2714e602cc823c5b81624583de9ec919975a5c0b52751b77dc1416c7b5392
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# LineHandleAdornment

A line-shaped handle that can be adorned to a [`Class.BasePart`](BasePart.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** HandleAdornment

## Description

`LineHandleAdornment` is a line-shaped handle that can be adorned to a
[`Class.BasePart`](BasePart.md). This line starts at the center of the adornment's
[`CFrame`](LineHandleAdornment.md) (offset by its
[`SizeRelativeOffset`](LineHandleAdornment.md)) and is
oriented along its [`CFrame`](LineHandleAdornment.md). If parented to a
player's [`Class.PlayerGui`](PlayerGui.md) or the [`Class.CoreGui`](CoreGui.md), handles can listen to input
events for purposes such as making dragger tools.

## Properties

### LineHandleAdornment.Length

Length of the line.

The length of the line in studs.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI

### LineHandleAdornment.Thickness

Thickness of the line in pixels.

The thickness of the line in pixels.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic, UI
