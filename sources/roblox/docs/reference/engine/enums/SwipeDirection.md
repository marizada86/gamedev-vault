---
title: "SwipeDirection"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/SwipeDirection.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/SwipeDirection.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/SwipeDirection
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 15ea5b540f3157e121985a221292c8394c4ae7355ce894f00f13750fc3a63b51
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SwipeDirection

The direction that a user is swiping on their touch screen.

- **Kind:** enum

## Description

The SwipeDirection Enum represents the direction in which a user swipes on a
[`Class.UserInputService.TouchEnabled`](../classes/UserInputService.md) device.

The [`Class.GuiObject.TouchSwipe`](../classes/GuiObject.md) and [`Class.UserInputService.TouchSwipe`](../classes/UserInputService.md)
events pass this enum as an argument.

## Items

- **Right** (value 0) — The user swiped right.
- **Left** (value 1) — The user swiped left.
- **Up** (value 2) — The user swiped up.
- **Down** (value 3) — The user swiped down.
- **None** (value 4) — The user did not swipe in a certain direction.
