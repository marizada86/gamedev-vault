---
title: "UIDragDetectorResponseStyle"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/UIDragDetectorResponseStyle.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/UIDragDetectorResponseStyle.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/UIDragDetectorResponseStyle
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 93c0e487e865e18ec04d601f11f577cdcb0352ad64c084cd398280c871421489
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# UIDragDetectorResponseStyle

Describes how the clicked [`Class.GuiObject`](../classes/GuiObject.md) will be treated once the desired
motion has been calculated.

- **Kind:** enum

## Description

Describes how the clicked [`Class.GuiObject`](../classes/GuiObject.md) will be treated once the desired
motion has been calculated.

## Items

- **Offset** (value 0) — Move by the [`Offset`](../datatypes/UDim.md) values of the detector's parent's [`Class.GuiObject.Position`](../classes/GuiObject.md) value.
- **Scale** (value 1) — Move by the [`Scale`](../datatypes/UDim.md) values of the detector's parent's [`Class.GuiObject.Position`](../classes/GuiObject.md) value.
- **CustomOffset** (value 2) — The UI element will not move at all, but the [`Offset`](../datatypes/UDim.md) values of the detector's [`DragUDim2`](../classes/UIDragDetector.md) will still be updated and the detector's events will still fire, allowing you to respond to drag manipulation however you'd like.
- **CustomScale** (value 3) — The UI element will not move at all, but the [`Scale`](../datatypes/UDim.md) values of the detector's [`DragUDim2`](../classes/UIDragDetector.md) will still be updated and the detector's events will still fire, allowing you to respond to drag manipulation however you'd like.
